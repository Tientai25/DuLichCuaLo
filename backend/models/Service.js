const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide service name'],
    trim: true,
    maxlength: [100, 'Name cannot exceed 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Please provide description'],
    maxlength: [2000, 'Description cannot exceed 2000 characters']
  },
  serviceType: {
    type: String,
    enum: ['motorbike', 'electric-car', 'photographer', 'equipment', 'other'],
    required: true
  },
  price: {
    amount: {
      type: Number,
      required: true
    },
    unit: {
      type: String,
      enum: ['hour', 'day', 'session', 'item'],
      required: true
    }
  },
  images: [{
    url: String,
    publicId: String
  }],
  specifications: [{
    key: String,
    value: String
  }],
  location: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point'
    },
    coordinates: {
      type: [Number]
    }
  },
  address: String,
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  totalReviews: {
    type: Number,
    default: 0
  },
  availability: {
    type: Boolean,
    default: true
  },
  quantity: {
    type: Number,
    default: 1
  },
  contact: {
    phone: String,
    email: String
  },
  deposit: {
    required: {
      type: Boolean,
      default: false
    },
    amount: Number
  },
  terms: [{
    type: String
  }],
  popular: {
    type: Boolean,
    default: false
  },
  active: {
    type: Boolean,
    default: true
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Service', serviceSchema);
