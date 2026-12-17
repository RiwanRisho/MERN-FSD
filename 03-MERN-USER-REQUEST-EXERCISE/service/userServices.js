const mongoose = require('mongoose');
const User = require('../model/userSchema');
const Request = require('../model/requestSchema');
const requests = require('./requestServices');
const withUserWriteLock = require('../utils/withUserWriteLock');
const httpError = require('../utils/httpError');

const userFields = ['name', 'email', 'password', 'age', 'role'];

function validateFields(fields) {
  const errors = [];
  for (const [key, value] of Object.entries(fields)) {
    if (!userFields.includes(key)) errors.push('Unsupported user field');
    else if (key === 'age' ? !Number.isFinite(value) : typeof value !== 'string') {
      errors.push(key === 'age' ? 'Age must be a number' : key + ' must be a string');
    }
  }
  if (errors.length) throw httpError(400, 'Validation failed', errors);
}

function validateId(id) {
  if (!mongoose.isObjectIdOrHexString(id)) throw httpError(400, 'Invalid user id');
}

async function getUser(id) {
  validateId(id);
  const user = await User.findById(id);
  if (!user) throw httpError(404, 'User not found');
  return user;
}

async function listUserRequests(id) {
  const user = await getUser(id);
  return requests.listForUser(user._id);
}

async function deleteUser(id) {
  validateId(id);
  return withUserWriteLock(id.toLowerCase(), async () => {
    const user = await getUser(id);
    if (user.role === 'ADMIN') throw httpError(403, 'ADMIN account cannot be deleted');

    // Remove requests first so a failed deletion can be retried while the owner still exists.
    const { deletedCount } = await Request.deleteMany({ user: user._id });
    await user.deleteOne();
    return deletedCount;
  });
}

module.exports = { validateFields, getUser, listUserRequests, deleteUser, listUsers: () => User.find() };
