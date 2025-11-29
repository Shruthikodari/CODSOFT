const express = require('express');
const router = express.Router();
const { readDB, writeDB } = require('../db');

// Register
router.post('/register', (req, res) => {
    const { username, password, role, name } = req.body; // role: 'employer' or 'candidate'
    const db = readDB();

    if (db.users.find(u => u.username === username)) {
        return res.status(400).json({ message: 'Username already exists' });
    }

    const newUser = {
        id: Date.now().toString(),
        username,
        password, // In real app, hash this!
        role,
        name
    };

    db.users.push(newUser);
    writeDB(db);

    res.status(201).json({ message: 'User registered successfully', user: { id: newUser.id, username, role, name } });
});

// Login
router.post('/login', (req, res) => {
    const { username, password } = req.body;
    const db = readDB();

    const user = db.users.find(u => u.username === username && u.password === password);

    if (!user) {
        return res.status(401).json({ message: 'Invalid credentials' });
    }

    res.json({ message: 'Login successful', user: { id: user.id, username: user.username, role: user.role, name: user.name } });
});

module.exports = router;
