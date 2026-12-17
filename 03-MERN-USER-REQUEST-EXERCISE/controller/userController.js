const users = require('../service/userServices');

exports.list = async (_req, res) => {
  const data = await users.listUsers();
  res.json({ success: true, message: 'Users fetched successfully', count: data.length, data });
};

exports.get = async (req, res) => {
  const data = await users.getUser(req.params.id);
  res.json({ success: true, message: 'User fetched successfully', data });
};

exports.requests = async (req, res) => {
  const data = await users.listUserRequests(req.params.id);
  res.json({ success: true, message: 'Requests fetched successfully', count: data.length, data });
};

exports.remove = async (req, res) => {
  const deletedRequests = await users.deleteUser(req.params.id);
  res.json({ success: true, message: 'User and their requests deleted successfully', deletedRequests });
};
