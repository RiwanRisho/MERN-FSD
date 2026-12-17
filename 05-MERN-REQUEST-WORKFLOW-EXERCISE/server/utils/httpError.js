module.exports = function httpError(status, message, errors) {
  return Object.assign(new Error(message), { status, errors });
};
