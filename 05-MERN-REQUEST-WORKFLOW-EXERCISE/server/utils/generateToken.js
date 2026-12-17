const jwt = require('jsonwebtoken');

function tokenSettings() {
  const secret = process.env.JWT_SECRET;
  const expiry = process.env.JWT_EXPIRES_IN || '1d';
  if (!secret?.trim()) throw new Error('JWT_SECRET is required');
  const match = /^([1-9]\d*)(s|m|h|d)$/.exec(expiry);
  const seconds = match && Number(match[1]) * { s: 1, m: 60, h: 3600, d: 86400 }[match[2]];
  if (!Number.isSafeInteger(seconds)) throw new Error('JWT_EXPIRES_IN must be a duration such as 1d');
  return { secret, seconds };
}

function generateToken(userId) {
  const { secret, seconds } = tokenSettings();
  return jwt.sign({ id: String(userId) }, secret, { algorithm: 'HS256', expiresIn: seconds });
}

module.exports = { tokenSettings, generateToken };
