module.exports = function errorMiddleware(error, _req, res, next) {
  if (res.headersSent) return next(error);
  const send = (status, message, errors) => res.status(status).json({ success: false, message, errors });

  if (error.code === 11000) return send(409, 'Email already exists');
  if (error.name === 'ValidationError') {
    return send(400, 'Validation failed', Object.values(error.errors).map(item => item.message));
  }
  if (error.type === 'entity.parse.failed') return send(400, 'Validation failed', ['Invalid JSON body']);
  if (error.name === 'TokenExpiredError') return send(401, 'Token expired, please login again');
  if (['JsonWebTokenError', 'NotBeforeError'].includes(error.name)) return send(401, 'Invalid token');
  if ([400, 401, 403, 404, 409].includes(error.status)) return send(error.status, error.message, error.errors);
  return send(500, 'Internal server error');
};
