const express = require('express');
const Book = require('../models/Book');
const auth = require('../middleware/auth');
const booksRouter = express.Router();

booksRouter.get('/', async (req, res) => {
    const books = Book.findAll();
    res.json(books);
});

booksRouter.post('/', auth, async (req, res) => {
    const book = new Book({ ...req.body, addedBy: req.user.id });
    book.save();
    res.json(book);
});

booksRouter.get('/:id', async (req, res) => {
    const book = Book.findById(req.params.id);
    res.json(book);
});

module.exports = booksRouter;