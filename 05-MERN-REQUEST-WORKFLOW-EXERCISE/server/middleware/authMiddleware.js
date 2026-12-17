const jwt = require('jsonwebtoken');
const { isObjectIdOrHexString } = require('mongoose');
const User = require('../model/userSchema');
const httpError = require('../utils/httpError');

exports.protect = async (req, _res, next) => {
  if (!req.cookies.token) throw httpError(401, 'Not authorized, please login');
  const claims = jwt.verify(req.cookies.token, process.env.JWT_SECRET, { algorithms: ['HS256'] });
  if (!isObjectIdOrHexString(claims.id)) throw httpError(401, 'Invalid token');
  req.user = await User.findById(claims.id);
  if (!req.user) throw httpError(401, 'User no longer exists');
  next();
};

exports.authorizeRoles = role => (req, _res, next) => {
  if (req.user.role !== role) throw httpError(403, 'Access denied: ' + role + ' role required');
  next();
};
