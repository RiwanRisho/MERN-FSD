const bcrypt = require('bcryptjs');
const User = require('../model/userSchema');
const httpError = require('../utils/httpError');

exports.register = async function register(body = {}) {
  const { name, email, password, age } = body;
  const fields = { name, email, password, age };
  const errors = Object.entries(fields).filter(([key, value]) => value !== undefined &&
    (key === 'age' ? typeof value !== 'number' || !Number.isFinite(value) : typeof value !== 'string'))
    .map(([key]) => key + ' has an invalid type');
  if (errors.length) throw httpError(400, 'Validation failed', errors);
  return User.create(fields);
};

exports.login = async function login(body = {}) {
  const { email, password } = body;
  if (typeof email !== 'string' || !email.trim() || typeof password !== 'string' || !password) {
    throw httpError(400, 'Email and password are required');
  }
  const user = await User.findOne({ email: email.trim().toLowerCase() }).select('+password');
  if (!user) throw httpError(404, 'User not found with this email');
  if (Buffer.byteLength(password) > 72 || !await bcrypt.compare(password, user.password)) {
    throw httpError(401, 'Incorrect password');
  }
  return user;
};
