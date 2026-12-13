const users = require('../service/userServices');

exports.list = async (_req, res) => {
  const data = await users.listUsers();
  res.json({ success: true, message: 'Users fetched successfully', count: data.length, data });
};

exports.get = async (req, res) => {
  const data = await users.getUser(req.params.id);
  res.json({ success: true, message: 'User fetched successfully', data });
};

exports.update = async (req, res) => {
  const data = await users.updateUser(req.params.id, req.body);
  res.json({ success: true, message: 'User updated successfully', data });
};

exports.remove = async (req, res) => {
  await users.deleteUser(req.params.id);
  res.json({ success: true, message: 'User deleted successfully' });
};
