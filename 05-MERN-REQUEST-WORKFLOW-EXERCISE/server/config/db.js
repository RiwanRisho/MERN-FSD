const mongoose = require('mongoose');
const User = require('../model/userSchema');
const Request = require('../model/requestSchema');

module.exports = async function connect() {
  if (!process.env.MONGO_URI) throw new Error('MONGO_URI is required');
  await mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 10000 });
  await Promise.all([User.init(), Request.init()]);
};
