require('dotenv').config();
const mongoose = require('mongoose');
const connectDatabase = require('../config/db');
const User = require('../model/userSchema');

async function createAdmin() {
  const required = ['MONGO_URI', 'ADMIN_NAME', 'ADMIN_EMAIL', 'ADMIN_PASSWORD', 'ADMIN_AGE'];
  const missing = required.filter(key => !process.env[key]);
  if (missing.length) {
    console.error('Missing environment variables: ' + missing.join(', '));
    process.exitCode = 1;
    return;
  }

  try {
    await connectDatabase();
    if (await User.exists({ role: 'ADMIN' })) {
      console.log('An ADMIN already exists. No new admin was created.');
      return;
    }

    await User.create({
      name: process.env.ADMIN_NAME,
      email: process.env.ADMIN_EMAIL,
      password: process.env.ADMIN_PASSWORD,
      age: Number(process.env.ADMIN_AGE),
      role: 'ADMIN'
    });
    console.log('Admin created successfully.');
  } catch (error) {
    process.exitCode = 1;
    if (error.code === 11000) console.error('This email already exists. Use a different ADMIN_EMAIL.');
    else if (error.name === 'ValidationError') {
      console.error('Validation failed:');
      for (const issue of Object.values(error.errors)) console.error('- ' + issue.message);
    } else console.error('Failed to create admin. Check MongoDB and MONGO_URI.');
  } finally {
    await mongoose.disconnect();
  }
}

createAdmin();
