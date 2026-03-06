const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  itemType: {
    type: String,
    enum: ['hotel', 'restaurant', 'tour', 'service'],
    required: true
  },
  itemId: {
    type: mongoose.Schema.Types.ObjectId,
    refPath: 'itemType',
    required: true
  },
  rating: {
    type: Number,
    required: [true, 'Please provide a rating'],
    min: 1,
    max: 5
  },
  title: {
    type: String,
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  comment: {
    type: String,
    required: [true, 'Please provide a comment'],
    maxlength: [1000, 'Comment cannot exceed 1000 characters']
  },
  images: [{
    url: String,
    publicId: String
  }],
  likes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  approved: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Prevent duplicate reviews from same user for same item
reviewSchema.index({ user: 1, itemId: 1 }, { unique: true });

// Static method to calculate average rating
reviewSchema.statics.calculateAverageRating = async function(itemType, itemId) {
  const stats = await this.aggregate([
    {
      $match: { itemId: itemId, itemType: itemType, approved: true }
    },
    {
      $group: {
        _id: '$itemId',
        averageRating: { $avg: '$rating' },
        totalReviews: { $sum: 1 }
      }
    }
  ]);

  try {
    const Model = mongoose.model(itemType.charAt(0).toUpperCase() + itemType.slice(1));
    if (stats.length > 0) {
      await Model.findByIdAndUpdate(itemId, {
        rating: stats[0].averageRating.toFixed(1),
        totalReviews: stats[0].totalReviews
      });
    } else {
      await Model.findByIdAndUpdate(itemId, {
        rating: 0,
        totalReviews: 0
      });
    }
  } catch (error) {
    console.error('Error updating rating:', error);
  }
};

// Update rating after save
reviewSchema.post('save', function() {
  this.constructor.calculateAverageRating(this.itemType, this.itemId);
});

// Update rating after remove
reviewSchema.post('remove', function() {
  this.constructor.calculateAverageRating(this.itemType, this.itemId);
});

module.exports = mongoose.model('Review', reviewSchema);
