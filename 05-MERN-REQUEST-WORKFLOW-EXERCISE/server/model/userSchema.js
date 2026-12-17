const { Schema, model } = require('mongoose');
const bcrypt = require('bcryptjs');

const emailPattern = /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/;
const userSchema = new Schema({
  name: { type: String, trim: true, required: [true, 'Name is required'] },
  email: {
    type: String, trim: true, lowercase: true, unique: true,
    required: [true, 'Email is required'], match: [emailPattern, 'Invalid email']
  },
  password: {
    type: String, required: [true, 'Password is required'], select: false,
    minlength: [8, 'Password must have at least 8 characters'],
    validate: [
      { validator: value => /[A-Z]/.test(value), message: 'Password must contain an uppercase letter' },
      { validator: value => /[a-z]/.test(value), message: 'Password must contain a lowercase letter' },
      { validator: value => /[^a-zA-Z0-9\s]/.test(value), message: 'Password must contain a special character' },
      { validator: value => Buffer.byteLength(value) <= 72, message: 'Password must be at most 72 bytes' }
    ]
  },
  age: { type: Number, required: [true, 'Age is required'], min: [18, 'Age must be 18 or above'] },
  role: { type: String, enum: ['USER', 'ADMIN'], default: 'USER' }
}, {
  timestamps: true,
  versionKey: false,
  toJSON: { transform(_doc, result) { delete result.password; } }
});

userSchema.pre('save', async function () {
  if (this.isModified('password')) this.password = await bcrypt.hash(this.password, 12);
});

module.exports = model('User', userSchema);
