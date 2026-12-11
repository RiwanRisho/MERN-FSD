module.exports = function errorMiddleware(err, req, res, next) {
  const send = (status, message, errors) => res.status(status).json({ success: false, message, errors });
  if (err.code === 11000) return send(409, 'Email already exists');
  if (err.name === 'ValidationError')
    return send(400, 'Validation failed', Object.values(err.errors).map(e => e.message));
  if (err.type || err instanceof URIError) return send(400, 'Invalid request');
  if ([400, 404].includes(err.status)) return send(err.status, err.message);
  return send(500, 'Internal server error');
};
