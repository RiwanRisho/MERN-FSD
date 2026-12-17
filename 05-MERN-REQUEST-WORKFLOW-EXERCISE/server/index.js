require('dotenv').config();
const express = require('express');
const cookieParser = require('cookie-parser');
const mongoose = require('mongoose');
const connect = require('./config/db');
const { tokenSettings } = require('./utils/generateToken');

async function start() {
  tokenSettings();
  await connect();
  const app = express();
  app.use(express.json());
  app.use(cookieParser());
  app.get('/health', (_req, res) => res.json({ status: 'OK', message: 'Server is running' }));
  app.use('/api/auth', require('./routes/authRoute'));
  app.use('/api/requests', require('./routes/requestRoute'));
  app.use((_req, res) => res.status(404).json({ success: false, message: 'Route not found' }));
  app.use(require('./middleware/errorMiddleware'));

  const port = Number(process.env.PORT || 5000);
  app.listen(port, () => console.log('Listening on port ' + port));
}

start().catch(async error => {
  if (/^(JWT_SECRET|JWT_EXPIRES_IN|MONGO_URI) /.test(error.message)) console.error(error.message);
  else console.error('Startup failed. Check MongoDB and MONGO_URI.', error.name, error.code ?? '');
  process.exitCode = 1;
  await mongoose.disconnect();
});
