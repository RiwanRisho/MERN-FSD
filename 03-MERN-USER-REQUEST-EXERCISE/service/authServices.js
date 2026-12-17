const bcrypt = require('bcryptjs');
const User = require('../model/userSchema');
const { validateFields } = require('./userServices');
const httpError = require('../utils/httpError');

async function register(body) {
  const { name, email, password, age } = body || {};
  const fields = { name, email, password, age };
  validateFields(Object.fromEntries(Object.entries(fields).filter(([, value]) => value !== undefined)));
  return User.create(fields);
}

async function login(body) {
  const { email, password } = body || {};
  if (typeof email !== 'string' || !email.trim() || typeof password !== 'string' || !password) {
    throw httpError(400, 'Email and password are required');
  }
  const user = await User.findOne({ email: email.trim().toLowerCase() }).select('+password');
  if (!user) throw httpError(404, 'User not found with this email');
  if (Buffer.byteLength(password) > 72 || !await bcrypt.compare(password, user.password)) {
    throw httpError(401, 'Incorrect password');
  }
  return user;
}

module.exports = { register, login };
