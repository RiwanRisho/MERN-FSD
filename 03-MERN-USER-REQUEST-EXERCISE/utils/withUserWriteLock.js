// Serialize request creation and cascade deletion for each owner in this process.
const pendingByUser = new Map();

module.exports = async function withUserWriteLock(userId, work) {
  const key = String(userId);
  const previous = pendingByUser.get(key) || Promise.resolve();
  const result = previous.then(work);
  const settled = result.then(() => undefined, () => undefined);
  pendingByUser.set(key, settled);
  try {
    return await result;
  } finally {
    if (pendingByUser.get(key) === settled) pendingByUser.delete(key);
  }
};
