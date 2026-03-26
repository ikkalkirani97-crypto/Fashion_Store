const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = 4000;
const JWT_SECRET = 'secret123';

// Middleware
app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'Accept']
}));
app.use(express.json());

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

// ── Routes ───────────────────────────────────────────────────────────────────
app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'FemEra Fashion API is running!',
        endpoints: {
            test: '/api/test',
            login: '/api/auth/login',
            register: '/api/auth/register'
        }
    });
});

app.get('/api/test', (req, res) => {
    res.json({ success: true, message: 'Backend running!' });
});

// ── LOGIN ────────────────────────────────────────────────────────────────────
app.post('/api/auth/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        console.log('🔵 Login attempt:', username);

        const user = mockUsers.find(u => u.username === username);
        if (!user) {
            return res.status(401).json({ success: false, message: 'Invalid username or password' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ success: false, message: 'Invalid username or password' });
        }

        const token = jwt.sign(
            { userId: user.id, username: user.username },
            JWT_SECRET,
            { expiresIn: '24h' }
        );

        res.json({
            success: true,
            message: 'Login successful',
            token,
            user: { id: user.id, username: user.username, email: user.email }
        });

    } catch (error) {
        console.error('🔴 Login error:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// ── REGISTER ─────────────────────────────────────────────────────────────────
app.post('/api/auth/register', async (req, res) => {
    try {
        const { username, email, password, fullName } = req.body;
        console.log('🔵 Register attempt:', username);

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

        const token = jwt.sign(
            { userId: newUser.id, username: newUser.username },
            JWT_SECRET,
            { expiresIn: '24h' }
        );

        res.status(201).json({
            success: true,
            message: 'User registered successfully!',
            token,
            user: { id: newUser.id, username: newUser.username, email: newUser.email, fullName: newUser.full_name }
        });

    } catch (error) {
        console.error('🔴 Register error:', error);
        res.status(500).json({ success: false, message: 'Registration failed' });
    }
});

// ── Start server ─────────────────────────────────────────────────────────────
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`📋 Test: http://localhost:${PORT}/api/test`);
});
