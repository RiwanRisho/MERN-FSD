const mongoose = require('mongoose');
module.exports = async function connectDB() {
  await mongoose.connect(process.env.MONGO_URI);
  await require('../model/userSchema').init(); // Wait for the unique index.
};
