const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const authRouter = express.Router();

// JWT Secret - in production, use environment variable
const JWT_SECRET = process.env.JWT_SECRET || 'your-super-secret-jwt-key-here';

authRouter.post('/signup', async (req, res) => {
    try {
        const { username, password } = req.body;
        
        // Validate input
        if (!username || !password) {
            return res.status(400).json({ error: 'Username and password are required' });
        }
        
        if (password.length < 6) {
            return res.status(400).json({ error: 'Password must be at least 6 characters long' });
        }
        
        const user = new User({ username, password });
        await user.save();
        res.json({ message: 'User created successfully' });
    } catch (e) {
        console.error('Signup error:', e);
        if (e.code === 11000) {
            res.status(400).json({ error: 'Username already exists' });
        } else {
            res.status(400).json({ error: e.message || 'Failed to create user' });
        }
    }
});

authRouter.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        
        // Validate input
        if (!username || !password) {
            return res.status(400).json({ error: 'Username and password are required' });
        }
        
        // Find user
        const user = await User.findOne({ username });
        if (!user) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }
        
        // Check password
        const isPasswordValid = await user.comparePassword(password);
        if (!isPasswordValid) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }
        
        // Generate token
        const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '7d' });
        res.json({ 
            token,
            user: {
                id: user._id,
                username: user.username
            }
        });
    } catch (e) {
        console.error('Login error:', e);
        res.status(500).json({ error: 'Login failed' });
    }
});

module.exports = authRouter;