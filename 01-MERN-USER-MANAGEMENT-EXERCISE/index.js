require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const app = express();
app.use(express.json());
app.get('/health', (req, res) => res.json({ status: 'OK', message: 'Server is running' }));
app.use('/api/users', require('./routes/userRoute'));
app.use((req, res) => res.status(404).json({ success: false, message: 'Route not found' }));
// Express 5 forwards rejected controller promises to this handler.
app.use(require('./middleware/errorMiddleware'));

const port = process.env.PORT || 3000;
connectDB().then(() => app.listen(port, () => console.log('Listening on port', port)))
  .catch(err => {
    console.error('Database startup failed. Check MONGO_URI and MongoDB.', err.name);
    process.exit(1);
  });
