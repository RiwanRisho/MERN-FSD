const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const schema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: {
    type: String, trim: true, lowercase: true, required: true, unique: true,
    match: [/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/, 'Invalid email']
  },
  password: {
    type: String, required: true, select: false,
    validate: [
      { validator: v => v.length >= 8, message: 'Password must have at least 8 characters' },
      { validator: v => /[A-Z]/.test(v), message: 'Password must contain an uppercase letter' },
      { validator: v => /[a-z]/.test(v), message: 'Password must contain a lowercase letter' },
      { validator: v => /[^a-zA-Z0-9\s]/.test(v), message: 'Password must contain a special character' },
      { validator: v => Buffer.byteLength(v) <= 72, message: 'Password exceeds bcrypt limit of 72 bytes' }
    ]
  },
  age: { type: Number, required: true, min: [18, 'Age must be 18 or above'] },
  role: { type: String, required: true, enum: ['USER', 'ADMIN'], default: 'USER' }
}, {
  timestamps: true,
  toJSON: { transform(doc, obj) { delete obj.password; delete obj.__v; } }
});

// Mongoose validates the plain text before running this save hook.
schema.pre('save', async function () {
  if (this.isModified('password')) this.password = await bcrypt.hash(this.password, 10);
});
module.exports = mongoose.model('User', schema);
