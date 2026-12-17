const service = require('../service/requestServices');

function list(res, data) {
  res.json({ success: true, message: 'Requests fetched successfully', count: data.length, data });
}

function record(res, message, data, status = 200) {
  res.status(status).json({ success: true, message, data });
}

exports.create = async (req, res) => record(res, 'Draft created successfully', await service.create(req.user, req.body), 201);
exports.mine = async (req, res) => list(res, await service.mine(req.user));
exports.all = async (_req, res) => list(res, await service.all());
exports.read = async (req, res) => record(res, 'Request fetched successfully', await service.read(req.params.id, req.user));
exports.edit = async (req, res) => record(res, 'Draft updated successfully', await service.edit(req.params.id, req.user, req.body));
exports.submit = async (req, res) => record(res, 'Request submitted successfully', await service.submit(req.params.id, req.user));
exports.discard = async (req, res) => record(res, 'Draft discarded successfully', await service.discard(req.params.id, req.user));
exports.cancel = async (req, res) => record(res, 'Request cancelled successfully', await service.cancel(req.params.id, req.user));

exports.decide = async (req, res) => {
  const data = await service.decide(req.params.id, req.user, req.body);
  const message = data.status === 'APPROVED' ? 'Request approved successfully' : 'Request rejected successfully';
  record(res, message, data);
};
