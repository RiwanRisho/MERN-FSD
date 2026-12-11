const users = require('../service/userServices');

exports.addUser = async (req, res) => {
  const data = await users.addUser(req.body);
  res.status(201).json({ success: true, message: 'User created successfully', data });
};
exports.getAllUsers = async (req, res) => {
  const data = await users.getAllUsers();
  res.json({ success: true, count: data.length, data });
};
exports.getAUser = async (req, res) => {
  const data = await users.getAUser(req.params.id);
  res.json({ success: true, data });
};
exports.updateUser = async (req, res) => {
  const data = await users.updateUser(req.params.id, req.body);
  res.json({ success: true, message: 'User updated successfully', data });
};
exports.deleteUser = async (req, res) => {
  await users.deleteUser(req.params.id);
  res.json({ success: true, message: 'User deleted successfully' });
};
