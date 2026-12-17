const auth = require('../service/authServices');
const { generateToken, tokenSettings } = require('../utils/generateToken');

function cookieOptions() {
  return { path: '/', httpOnly: true, sameSite: 'strict', secure: process.env.NODE_ENV === 'production' };
}

exports.register = async (req, res) => {
  const data = await auth.register(req.body);
  res.status(201).json({ success: true, message: 'User registered successfully', data });
};

exports.login = async (req, res) => {
  const data = await auth.login(req.body);
  res.cookie('token', generateToken(data._id), {
    ...cookieOptions(),
    maxAge: 1000 * tokenSettings().seconds
  });
  res.json({ success: true, message: 'Login successful', data });
};

exports.me = (req, res) => res.json({ success: true, data: req.user });

exports.logout = (_req, res) => {
  res.clearCookie('token', cookieOptions());
  res.json({ success: true, message: 'Logged out successfully' });
};
