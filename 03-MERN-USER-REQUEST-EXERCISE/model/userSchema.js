const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: { type: String, trim: true, required: [true, 'Name is required'] },
  email: {
    type: String, required: [true, 'Email is required'], unique: true,
    trim: true, lowercase: true,
    match: [/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/, 'Invalid email']
  },
  password: {
    type: String, select: false, required: [true, 'Password is required'],
    validate: [
      { validator: value => value.length >= 8, message: 'Password must have at least 8 characters' },
      { validator: value => /[A-Z]/.test(value), message: 'Password must contain an uppercase letter' },
      { validator: value => /[a-z]/.test(value), message: 'Password must contain a lowercase letter' },
      { validator: value => /[^a-zA-Z0-9\s]/.test(value), message: 'Password must contain a special character' },
      { validator: value => Buffer.byteLength(value) <= 72, message: 'Password must be at most 72 bytes' }
    ]
  },
  age: { type: Number, required: [true, 'Age is required'], min: [18, 'Age must be 18 or above'] },
  role: { type: String, required: true, enum: ['USER', 'ADMIN'], default: 'USER' }
}, {
  timestamps: true,
  toJSON: {
    transform(_document, data) {
      delete data.password;
      delete data.__v;
    }
  }
});

userSchema.pre('save', async function hashChangedPassword() {
  if (this.isModified('password')) this.password = await bcrypt.hash(this.password, 12);
});

module.exports = mongoose.model('User', userSchema);
