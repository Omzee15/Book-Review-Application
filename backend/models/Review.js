const mongoose = require('mongoose');

const ReviewSchema = new mongoose.Schema({
    book: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Book',
        required: true
    },
    user: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User',
        required: true
    },
    rating: { 
        type: Number, 
        min: 1, 
        max: 5,
        required: true
    },
    comment: {
        type: String,
        trim: true,
        maxlength: 500
    }
}, {
    timestamps: true
});

// Compound index to prevent duplicate reviews from same user for same book
ReviewSchema.index({ book: 1, user: 1 }, { unique: true });

// Index for efficient queries
ReviewSchema.index({ book: 1 });
ReviewSchema.index({ user: 1 });

module.exports = mongoose.model('Review', ReviewSchema);