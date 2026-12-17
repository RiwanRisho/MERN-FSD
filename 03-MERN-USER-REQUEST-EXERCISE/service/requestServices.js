const mongoose = require('mongoose');
const Request = require('../model/requestSchema');
const User = require('../model/userSchema');
const httpError = require('../utils/httpError');
const withUserWriteLock = require('../utils/withUserWriteLock');

const fields = ['loanType', 'amount', 'tenureMonths', 'purpose'];

function validateTypes(values) {
  const errors = Object.entries(values).flatMap(([key, value]) => {
    const numeric = key === 'amount' || key === 'tenureMonths';
    const valid = numeric ? Number.isFinite(value) : typeof value === 'string';
    return valid ? [] : [key + (numeric ? ' must be a number' : ' must be a string')];
  });
  if (errors.length) throw httpError(400, 'Validation failed', errors);
}

async function create(user, body = {}) {
  const values = Object.fromEntries(fields.filter(field => Object.hasOwn(body, field))
    .map(field => [field, body[field]]));
  validateTypes(values);
  return withUserWriteLock(user._id, async () => {
    if (!await User.exists({ _id: user._id })) throw httpError(401, 'User no longer exists');
    return Request.create({ ...values, user: user._id });
  });
}

function listForUser(userId) {
  return Request.find({ user: userId }).sort({ createdAt: -1, _id: -1 });
}

function listAll() {
  return Request.find().sort({ createdAt: -1, _id: -1 }).populate('user', 'name email role');
}

async function lookup(id) {
  if (!mongoose.isObjectIdOrHexString(id)) throw httpError(400, 'Invalid request id');
  const request = await Request.findById(id);
  if (!request) throw httpError(404, 'Request not found');
  return request;
}

function isOwner(request, actor) {
  return request.user.equals(actor._id);
}

async function read(id, actor) {
  const request = await lookup(id);
  if (actor.role !== 'ADMIN' && !isOwner(request, actor)) {
    throw httpError(403, 'Access denied: you can only access your own requests');
  }
  return request.populate([
    { path: 'user', select: 'name email role' },
    { path: 'reviewedBy', select: 'name email' }
  ]);
}

function ensurePending(request) {
  if (request.status !== 'PENDING') {
    throw httpError(409, 'Request is already ' + request.status + ' and cannot be changed');
  }
}

async function pendingForOwner(id, actor) {
  const request = await lookup(id);
  if (!isOwner(request, actor)) {
    throw httpError(403, 'Access denied: only the owner can edit or cancel this request');
  }
  ensurePending(request);
  return request;
}

async function updatePending(request, fieldsToSet) {
  // The status condition prevents a competing decision or cancellation from being overwritten.
  const updated = await Request.findOneAndUpdate(
    { _id: request._id, status: 'PENDING' },
    { $set: fieldsToSet },
    { new: true, runValidators: true }
  );
  if (updated) return updated;
  ensurePending(await lookup(request._id));
  throw httpError(409, 'Request changed during update');
}

async function edit(id, actor, body = {}) {
  const request = await pendingForOwner(id, actor);
  const keys = Object.keys(body);
  if (!keys.length) throw httpError(400, 'No fields provided to update');
  if (keys.some(key => !fields.includes(key))) {
    throw httpError(400, 'Only loanType, amount, tenureMonths and purpose can be edited');
  }
  validateTypes(body);
  return updatePending(request, body);
}

async function cancel(id, actor) {
  return updatePending(await pendingForOwner(id, actor), { status: 'CANCELLED' });
}

async function decide(id, actor, body = {}) {
  const request = await lookup(id);
  ensurePending(request);
  const { status, remarks } = body;
  if (!['APPROVED', 'REJECTED'].includes(status)) {
    throw httpError(400, 'Status must be APPROVED or REJECTED');
  }
  if (remarks !== undefined) validateTypes({ remarks });
  if (status === 'REJECTED' && !remarks?.trim()) {
    throw httpError(400, 'Remarks are required when rejecting a request');
  }
  const decision = { status, reviewedBy: actor._id, reviewedAt: new Date() };
  if (remarks !== undefined) decision.remarks = remarks;
  return updatePending(request, decision);
}

module.exports = { create, listForUser, listAll, read, edit, cancel, decide };
