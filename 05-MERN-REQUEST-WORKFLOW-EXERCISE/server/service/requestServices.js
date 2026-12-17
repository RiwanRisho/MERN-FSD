const { isObjectIdOrHexString } = require('mongoose');
const Request = require('../model/requestSchema');
const httpError = require('../utils/httpError');

const editable = ['loanType', 'amount', 'tenureMonths', 'purpose'];
const ownerError = 'Access denied: only the owner can edit, submit, cancel or discard this request';
const ownerProjection = 'name email role';
const active = { isDeleted: { $ne: true } };

function validateTypes(fields) {
  const errors = Object.entries(fields).flatMap(([key, value]) => {
    const expected = ['amount', 'tenureMonths'].includes(key) ? 'number' : 'string';
    return typeof value === expected && (expected !== 'number' || Number.isFinite(value))
      ? [] : [key + ' must be a ' + expected];
  });
  if (errors.length) throw httpError(400, 'Validation failed', errors);
}

async function findVisible(id, actor) {
  if (!isObjectIdOrHexString(id)) throw httpError(400, 'Invalid request id');
  const query = { ...active, _id: id };
  if (actor.role === 'ADMIN') query.status = { $ne: 'DRAFT' };
  const request = await Request.findOne(query);
  if (!request) throw httpError(404, 'Request not found');
  return request;
}

function assertOwner(request, actor, message) {
  if (!request.user.equals(actor._id)) throw httpError(403, message);
}

function assertState(request, state, action) {
  if (request.status !== state) throw httpError(409, 'Only ' + state + ' requests can be ' + action);
}

async function update(id, actor, state, action, changes, ownerOnly = true) {
  const request = await findVisible(id, actor);
  if (ownerOnly) assertOwner(request, actor, ownerError);
  assertState(request, state, action);
  // Match the expected status in the write, so competing actions cannot overwrite a decision.
  const result = await Request.findOneAndUpdate(
    { ...active, _id: id, status: state },
    { $set: changes() },
    { returnDocument: 'after', runValidators: true }
  );
  if (result) return result;
  assertState(await findVisible(id, actor), state, action);
  throw httpError(409, 'Only ' + state + ' requests can be ' + action);
}

exports.create = (actor, body = {}) => {
  const fields = Object.fromEntries(editable.filter(key => Object.hasOwn(body, key)).map(key => [key, body[key]]));
  validateTypes(fields);
  return Request.create({ ...fields, user: actor._id });
};

exports.mine = actor => Request.find({ ...active, user: actor._id }).sort({ createdAt: -1, _id: -1 });

exports.all = () => Request.find({ ...active, status: { $ne: 'DRAFT' } })
  .sort({ createdAt: -1, _id: -1 }).populate('user', ownerProjection);

exports.read = async (id, actor) => {
  const request = await findVisible(id, actor);
  if (actor.role !== 'ADMIN') assertOwner(request, actor, 'Access denied: you can only access your own requests');
  return request.populate([{ path: 'user', select: ownerProjection }, { path: 'reviewedBy', select: 'name email' }]);
};

exports.edit = (id, actor, body = {}) => update(id, actor, 'DRAFT', 'edited', () => {
  const keys = Object.keys(body);
  if (!keys.length) throw httpError(400, 'No fields provided to update');
  if (keys.some(key => !editable.includes(key))) {
    throw httpError(400, 'Only loanType, amount, tenureMonths and purpose can be edited');
  }
  validateTypes(body);
  return body;
});

exports.submit = (id, actor) => update(id, actor, 'DRAFT', 'submitted', () => ({
  status: 'PENDING', submittedAt: new Date()
}));

exports.discard = (id, actor) => update(id, actor, 'DRAFT', 'discarded', () => ({
  isDeleted: true, deletedAt: new Date()
}));

exports.cancel = (id, actor) => update(id, actor, 'PENDING', 'cancelled', () => ({ status: 'CANCELLED' }));

exports.decide = (id, actor, body = {}) => update(id, actor, 'PENDING', 'approved or rejected', () => {
  const { status, remarks } = body;
  if (!['APPROVED', 'REJECTED'].includes(status)) throw httpError(400, 'Status must be APPROVED or REJECTED');
  if (remarks !== undefined) validateTypes({ remarks });
  if (status === 'REJECTED' && !remarks?.trim()) {
    throw httpError(400, 'Remarks are required when rejecting a request');
  }
  return { status, reviewedBy: actor._id, reviewedAt: new Date(), ...(remarks !== undefined ? { remarks } : {}) };
}, false);
