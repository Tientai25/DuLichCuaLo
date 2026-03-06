const mongoose = require('mongoose');

const tourSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide tour name'],
    trim: true,
    maxlength: [150, 'Name cannot exceed 150 characters']
  },
  description: {
    type: String,
    required: [true, 'Please provide description'],
    maxlength: [3000, 'Description cannot exceed 3000 characters']
  },
  shortDescription: {
    type: String,
    maxlength: [200, 'Short description cannot exceed 200 characters']
  },
  tourType: {
    type: String,
    enum: ['island', 'fishing', 'cultural', 'adventure', 'sightseeing', 'food'],
    required: true
  },
  duration: {
    value: Number,
    unit: {
      type: String,
      enum: ['hours', 'days']
    }
  },
  price: {
    type: Number,
    required: [true, 'Please provide tour price']
  },
  groupSize: {
    min: Number,
    max: Number
  },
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
  images: [{
    url: String,
    publicId: String
  }],
  itinerary: [{
    time: String,
    activity: String,
    location: String
  }],
  included: [{
    type: String
  }],
  excluded: [{
    type: String
  }],
  meetingPoint: {
    address: String,
    location: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point'
      },
      coordinates: [Number]
    }
  },
  availability: [{
    date: Date,
    slots: Number,
    booked: {
      type: Number,
      default: 0
    }
  }],
  contact: {
    phone: String,
    email: String
  },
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

module.exports = mongoose.model('Tour', tourSchema);
