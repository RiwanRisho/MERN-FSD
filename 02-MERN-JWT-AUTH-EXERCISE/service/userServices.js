const mongoose = require('mongoose');
const User = require('../model/userSchema');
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

async function updateUser(id, fields) {
  validateId(id);
  if (!fields || Object.keys(fields).length === 0) {
    throw httpError(400, 'No fields provided to update');
  }
  validateFields(fields);
  const user = await getUser(id);
  user.set(fields);
  return user.save({ validateModifiedOnly: true });
}

async function deleteUser(id) {
  validateId(id);
  if (!await User.findByIdAndDelete(id)) throw httpError(404, 'User not found');
}

module.exports = { validateFields, getUser, updateUser, deleteUser, listUsers: () => User.find() };
