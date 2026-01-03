const mongoose = require('mongoose');

const ReviewSchema = new mongoose.Schema({
    userId: {
        type: String, // Google UID
        required: true,
        ref: 'User'
    },
    userType: {
        type: String, // 'Verified Student', 'Alumni', etc.
        default: 'Verified Student'
    },
    userName: {
        type: String,
        required: true
    },
    userImage: {
        type: String
    },
    collegeId: {
        type: String, // College Code
        required: true
    },
    rating: {
        type: Number,
        required: true,
        min: 1,
        max: 5
    },
    title: {
        type: String,
        required: true,
        trim: true
    },
    content: {
        type: String,
        required: true
    },
    pros: {
        type: String
    },
    cons: {
        type: String
    },
    verified: {
        type: Boolean,
        default: true
    },
    helpfulCount: {
        type: Number,
        default: 0
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

// Prevent multiple reviews from same user for same college
ReviewSchema.index({ userId: 1, collegeId: 1 }, { unique: true });

module.exports = mongoose.model('Review', ReviewSchema);
