require('dotenv').config();
const express = require('express');
const cookieParser = require('cookie-parser');
const connectDatabase = require('./config/db');
const { checkTokenConfig } = require('./utils/generateToken');
const errorMiddleware = require('./middleware/errorMiddleware');

const app = express();
app.use(express.json());
app.use(cookieParser());
app.get('/health', (_req, res) => res.json({ status: 'OK', message: 'Server is running' }));
app.use('/api/auth', require('./routes/authRoute'));
app.use('/api/requests', require('./routes/requestRoute'));
app.use('/api/users', require('./routes/userRoute'));
app.use((_req, res) => res.status(404).json({ success: false, message: 'Route not found' }));
app.use(errorMiddleware);

async function start() {
  checkTokenConfig();
  await connectDatabase();
  const port = Number(process.env.PORT || 5000);
  app.listen(port, () => console.log('Listening on port ' + port));
}

start().catch(error => {
  const configError = /^(JWT_SECRET |JWT_EXPIRES_IN |MONGO_URI is required$)/.test(error.message);
  console.error(configError ? error.message : 'Server startup failed. Check MongoDB and MONGO_URI.');
  process.exitCode = 1;
  require('mongoose').disconnect();
});
