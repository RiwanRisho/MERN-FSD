const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const User = require('../model/userSchema');
const httpError = require('../utils/httpError');

async function protect(req, _res, next) {
  const token = req.cookies?.token;
  if (token === undefined) throw httpError(401, 'Not authorized, please login');
  const payload = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ['HS256'] });
  if (!mongoose.isObjectIdOrHexString(payload.id)) throw httpError(401, 'Invalid token');
  req.user = await User.findById(payload.id);
  if (!req.user) throw httpError(401, 'User no longer exists');
  next();
}

function authorizeRoles(...roles) {
  return (req, _res, next) => {
    if (!roles.includes(req.user.role)) {
      throw httpError(403, 'Access denied: ' + roles.join(' or ') + ' role required');
    }
    next();
  };
}

function ownProfileOrAdmin(req, _res, next) {
  if (req.user.role !== 'ADMIN' && String(req.user.id) !== req.params.id.toLowerCase()) {
    throw httpError(403, 'Access denied: you can only access your own profile');
  }
  next();
}

function rejectUserRoleChange(req, _res, next) {
  if (req.user.role !== 'ADMIN' && Object.hasOwn(req.body || {}, 'role')) {
    throw httpError(403, 'Only ADMIN can change a role');
  }
  next();
}

module.exports = { protect, authorizeRoles, ownProfileOrAdmin, rejectUserRoleChange };
