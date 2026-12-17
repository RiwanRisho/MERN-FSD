const jwt = require('jsonwebtoken');
const auth = require('../service/authServices');
const { generateToken } = require('../utils/generateToken');

function cookieOptions() {
  return { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'strict', path: '/' };
}

exports.register = async (req, res) => {
  const data = await auth.register(req.body);
  res.status(201).json({ success: true, message: 'User registered successfully', data });
};

exports.login = async (req, res) => {
  const data = await auth.login(req.body);
  const token = generateToken(data._id);
  const { iat, exp } = jwt.decode(token);
  res.cookie('token', token, { ...cookieOptions(), maxAge: (exp - iat) * 1000 });
  res.json({ success: true, message: 'Login successful', data });
};

exports.logout = (_req, res) => {
  res.clearCookie('token', cookieOptions());
  res.json({ success: true, message: 'Logged out successfully' });
};

exports.me = (req, res) => res.json({ success: true, data: req.user });
