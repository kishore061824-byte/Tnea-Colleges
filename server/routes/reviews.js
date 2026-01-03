const express = require('express');
const router = express.Router();
const Review = require('../models/Review');

// @route   GET /api/reviews/:collegeId
// @desc    Get all reviews for a college
// @access  Public
router.get('/:collegeId', async (req, res) => {
    try {
        const reviews = await Review.find({ collegeId: req.params.collegeId })
            .sort({ createdAt: -1 }); // Newest first
        res.json(reviews);
    } catch (err) {
        console.error(err);
        res.status(500).json({ msg: 'Server Error' });
    }
});

// @route   POST /api/reviews
// @desc    Add a review
// @access  Private
router.post('/', async (req, res) => {
    const { userId, userName, userImage, collegeId, rating, title, content, pros, cons } = req.body;

    if (!userId || !collegeId || !rating || !content || !title) {
        return res.status(400).json({ msg: 'Please enter all required fields including a title' });
    }

    try {
        const newReview = new Review({
            userId,
            userName,
            userImage,
            collegeId,
            rating,
            title,
            content,
            pros,
            cons
        });

        const review = await newReview.save();
        res.json(review);
    } catch (err) {
        // Handle duplicate review error
        if (err.code === 11000) {
            return res.status(400).json({ msg: 'You have already reviewed this college' });
        }
        console.error(err);
        res.status(500).json({ msg: 'Server Error' });
    }
});

// @route   DELETE /api/reviews/:id
// @desc    Delete a review
// @access  Private (Owner only logic can be enhanced with middleware)
router.delete('/:id', async (req, res) => {
    try {
        const review = await Review.findById(req.params.id);
        if (!review) return res.status(404).json({ msg: 'Review not found' });

        await review.deleteOne();
        res.json({ msg: 'Review removed' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ msg: 'Server Error' });
    }
});

module.exports = router;
