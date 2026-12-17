require('dotenv').config();
const mongoose = require('mongoose');
const connect = require('../config/db');
const User = require('../model/userSchema');

async function seed() {
  const required = ['MONGO_URI', 'ADMIN_NAME', 'ADMIN_EMAIL', 'ADMIN_PASSWORD', 'ADMIN_AGE'];
  const missing = required.filter(key => !process.env[key]);
  if (missing.length) throw new Error('Missing environment variables: ' + missing.join(', '));
  await connect();
  if (await User.exists({ role: 'ADMIN' })) {
    console.log('An ADMIN already exists. No new admin was created.');
    return;
  }
  await User.create({
    name: process.env.ADMIN_NAME, email: process.env.ADMIN_EMAIL, password: process.env.ADMIN_PASSWORD,
    age: Number(process.env.ADMIN_AGE), role: 'ADMIN'
  });
  console.log('Admin created successfully.');
}

seed().catch(error => {
  if (error.name === 'ValidationError') {
    console.error('Validation failed:');
    for (const issue of Object.values(error.errors)) console.error('- ' + issue.message);
  } else if (error.code === 11000) console.error('That email already exists. Choose a different ADMIN_EMAIL.');
  else if (error.message.startsWith('Missing environment variables:')) console.error(error.message);
  else console.error('Admin setup failed. Check the MongoDB connection.', error.name, error.code ?? '');
  process.exitCode = 1;
}).finally(() => mongoose.disconnect());
