const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const router = express.Router();
const JWT_SECRET = 'your_jwt_secret_key_change_this_in_production';

// ── Mock in-memory user store (replace with Firebase later) ──────────────────
const mockUsers = [
    {
        id: 1,
        username: 'testuser',
        email: 'test@example.com',
        // bcrypt hash of "password123"
        password: '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy',
        full_name: 'Test User'
    }
];
let nextId = 2;

// ── REGISTER ─────────────────────────────────────────────────────────────────
router.post('/register', async (req, res) => {
    try {
        const { username, email, password, fullName } = req.body;

        const exists = mockUsers.find(u => u.username === username || u.email === email);
        if (exists) {
            return res.status(400).json({ success: false, message: 'Username or email already exists!' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = {
            id: nextId++,
            username,
            email,
            password: hashedPassword,
            full_name: fullName || username
        };
        mockUsers.push(newUser);

        res.status(201).json({
            success: true,
            message: 'Registration successful!',
            userId: newUser.id
        });

    } catch (error) {
        console.error('Register Error:', error);
        res.status(500).json({ success: false, message: 'Server error during registration' });
    }
});

// ── LOGIN ────────────────────────────────────────────────────────────────────
router.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;

        const user = mockUsers.find(u => u.username === username);
        if (!user) {
            return res.status(401).json({ success: false, message: 'Invalid username or password!' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ success: false, message: 'Invalid username or password!' });
        }

        const token = jwt.sign(
            { userId: user.id, username: user.username },
            JWT_SECRET,
            { expiresIn: '24h' }
        );

        res.json({
            success: true,
            message: 'Login successful!',
            token,
            user: { id: user.id, username: user.username, email: user.email, fullName: user.full_name }
        });

    } catch (error) {
        console.error('Login Error:', error);
        res.status(500).json({ success: false, message: 'Server error during login' });
    }
});

// ── GET ALL USERS (mock) ──────────────────────────────────────────────────────
router.get('/users', (req, res) => {
    const safeUsers = mockUsers.map(({ password, ...u }) => u);
    res.json({ success: true, count: safeUsers.length, users: safeUsers });
});

module.exports = router;
