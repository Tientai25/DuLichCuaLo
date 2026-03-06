const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Vui lòng nhập họ tên'],
    trim: true,
    maxlength: [50, 'Họ tên không quá 50 ký tự']
  },
  // Email bắt buộc, dùng để đăng nhập + nhận OTP
  email: {
    type: String,
    required: [true, 'Vui lòng nhập email'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [
      /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
      'Email không hợp lệ'
    ]
  },
  // Số điện thoại tuỳ chọn
  phone: {
    type: String,
    unique: true,
    sparse: true, // cho phép null
    trim: true,
  },
  address: {
    type: String,
    trim: true,
    maxlength: [200, 'Địa chỉ không quá 200 ký tự']
  },
  bio: {
    type: String,
    trim: true,
    maxlength: [300, 'Giới thiệu không quá 300 ký tự']
  },
  password: {
    type: String,
    required: [true, 'Vui lòng nhập mật khẩu'],
    minlength: [6, 'Mật khẩu ít nhất 6 ký tự'],
    select: false
  },
  isVerified: {
    type: Boolean,
    default: false,
  },
  avatar: {
    type: String,
    default: 'https://res.cloudinary.com/demo/image/upload/default_avatar.png'
  },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user'
  },
  favorites: [{
    itemType: {
      type: String,
      enum: ['hotel', 'restaurant', 'tour', 'service']
    },
    itemId: {
      type: mongoose.Schema.Types.ObjectId,
      refPath: 'favorites.itemType'
    }
  }],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) {
    return next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Method to check password
userSchema.methods.matchPassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
