const User = require('../model/userSchema');
const mongoose = require('mongoose');

function fail(status, message) {
  throw Object.assign(new Error(message), { status });
}

function checkBody(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body) || !Object.keys(body).length)
    fail(400, 'Provide user fields');
  for (const [field, value] of Object.entries(body)) {
    if (!['name', 'email', 'age', 'role', 'password'].includes(field))
      fail(400, 'Unknown field');
    if (field === 'age' ? !Number.isFinite(value) : typeof value !== 'string')
      fail(400, 'Invalid type for ' + field);
  }
}

async function find(id, remove = false) {
  if (!mongoose.isObjectIdOrHexString(id)) fail(400, 'Invalid user id');
  const user = await (remove ? User.findByIdAndDelete(id) : User.findById(id));
  if (!user) fail(404, 'User not found');
  return user;
}

exports.addUser = body => {
  checkBody(body);
  return User.create(body);
};
exports.getAllUsers = () => User.find();
exports.getAUser = id => find(id);
exports.updateUser = async (id, body) => {
  checkBody(body);
  const user = await find(id);
  user.set(body);
  return user.save({ validateModifiedOnly: true });
};
exports.deleteUser = id => find(id, true);
