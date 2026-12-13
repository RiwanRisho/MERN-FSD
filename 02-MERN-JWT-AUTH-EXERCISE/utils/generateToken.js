const jwt = require('jsonwebtoken');

function checkTokenConfig() {
  if (!process.env.JWT_SECRET?.trim()) throw new Error('JWT_SECRET is required');
  const expiry = process.env.JWT_EXPIRES_IN || '1d';
  if (!/^[1-9]\d*[smhd]$/.test(expiry)) {
    throw new Error('JWT_EXPIRES_IN must be a positive duration such as 1d or 10s');
  }
}

function generateToken(id) {
  return jwt.sign({ id: String(id) }, process.env.JWT_SECRET, {
    algorithm: 'HS256',
    expiresIn: process.env.JWT_EXPIRES_IN || '1d'
  });
}

module.exports = { checkTokenConfig, generateToken };
