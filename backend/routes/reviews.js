const express = require('express');
const Review = require('../models/Review');
const auth = require('../middleware/auth');
const reviewsRouter = express.Router();

reviewsRouter.get('/book/:bookId', async (req, res) => {
    const reviews = Review.findByBook(req.params.bookId);
    res.json(reviews);
});

reviewsRouter.post('/book/:bookId', auth, async (req, res) => {
    const review = new Review({
        book: req.params.bookId,
        user: req.user.id,
        rating: req.body.rating,
        comment: req.body.comment
    });
    review.save();
    res.json(review);
});

module.exports = reviewsRouter;