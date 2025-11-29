const express = require('express');
const router = express.Router();
const { readDB, writeDB } = require('../db');

// Create Quiz
router.post('/', (req, res) => {
    const { title, questions, creatorId } = req.body;
    const db = readDB();

    const newQuiz = {
        id: Date.now().toString(),
        title,
        questions, // Array of { question, options: [], correctOptionIndex }
        creatorId,
        createdAt: new Date().toISOString()
    };

    db.quizzes.push(newQuiz);
    writeDB(db);

    res.status(201).json(newQuiz);
});

// List Quizzes
router.get('/', (req, res) => {
    const db = readDB();
    res.json(db.quizzes);
});

// Get Quiz by ID
router.get('/:id', (req, res) => {
    const db = readDB();
    const quiz = db.quizzes.find(q => q.id === req.params.id);
    if (!quiz) return res.status(404).json({ message: 'Quiz not found' });
    res.json(quiz);
});

// Submit Quiz Result
router.post('/:id/submit', (req, res) => {
    const { userId, answers } = req.body; // answers: { questionIndex: selectedOptionIndex }
    const quizId = req.params.id;
    const db = readDB();

    const quiz = db.quizzes.find(q => q.id === quizId);
    if (!quiz) return res.status(404).json({ message: 'Quiz not found' });

    let score = 0;
    quiz.questions.forEach((q, index) => {
        if (answers[index] === q.correctOptionIndex) {
            score++;
        }
    });

    const result = {
        id: Date.now().toString(),
        quizId,
        userId,
        score,
        totalQuestions: quiz.questions.length,
        submittedAt: new Date().toISOString()
    };

    db.results.push(result);
    writeDB(db);

    res.json({ message: 'Quiz submitted', score, totalQuestions: quiz.questions.length });
});

module.exports = router;
