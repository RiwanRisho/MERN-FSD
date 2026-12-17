const requests = require('../service/requestServices');

function sendList(res, data) {
  res.json({ success: true, message: 'Requests fetched successfully', count: data.length, data });
}

exports.create = async (req, res) => {
  const data = await requests.create(req.user, req.body);
  res.status(201).json({ success: true, message: 'Request created successfully', data });
};

exports.mine = async (req, res) => sendList(res, await requests.listForUser(req.user._id));
exports.list = async (_req, res) => sendList(res, await requests.listAll());

exports.get = async (req, res) => {
  const data = await requests.read(req.params.id, req.user);
  res.json({ success: true, message: 'Request fetched successfully', data });
};

exports.edit = async (req, res) => {
  const data = await requests.edit(req.params.id, req.user, req.body);
  res.json({ success: true, message: 'Request updated successfully', data });
};

exports.cancel = async (req, res) => {
  const data = await requests.cancel(req.params.id, req.user);
  res.json({ success: true, message: 'Request cancelled successfully', data });
};

exports.decide = async (req, res) => {
  const data = await requests.decide(req.params.id, req.user, req.body);
  const message = data.status === 'APPROVED' ? 'Request approved successfully' : 'Request rejected successfully';
  res.json({ success: true, message, data });
};
