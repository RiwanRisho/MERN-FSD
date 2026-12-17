module.exports = function errorMiddleware(error, _req, res, next) {
  if (res.headersSent) return next(error);

  const fail = (status, message, errors) => res.status(status).json({ success: false, message, errors });
  if (error.name === 'ValidationError') {
    return fail(400, 'Validation failed', Object.values(error.errors).map(item => item.message));
  }
  if (error.code === 11000) return fail(409, 'Email already exists');
  if (error.name === 'CastError' && error.path === '_id') return fail(400, 'Invalid user id');
  if (error.name === 'TokenExpiredError') return fail(401, 'Token expired, please login again');
  if (['JsonWebTokenError', 'NotBeforeError'].includes(error.name)) return fail(401, 'Invalid token');
  if (error.type === 'entity.parse.failed' || error instanceof URIError) {
    return fail(400, 'Validation failed', ['Malformed request']);
  }
  if ([400, 401, 403, 404, 409].includes(error.status)) return fail(error.status, error.message, error.errors);
  return fail(500, 'Internal server error');
};
