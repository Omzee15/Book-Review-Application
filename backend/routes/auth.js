const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const authRouter = express.Router();

authRouter.post('/signup', async (req, res) => {
    try {
        const user = new User(req.body);
        await user.save();
        res.json({ message: 'User created' });
    } catch (e) {
        res.status(400).json({ error: e.message || 'Username already exists' });
    }
});

authRouter.post('/login', async (req, res) => {
    const user = User.findOne({ username: req.body.username });
    if (!user || !(await User.comparePassword(req.body.password, user.password)))
        return res.status(401).json({ error: 'Invalid credentials' });
    const token = jwt.sign({ id: user.id }, 'secret');
    res.json({ token });
});

module.exports = authRouter;