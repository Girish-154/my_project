const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const Question = require('../models/Question');
const TestResult = require('../models/TestResult');

// Get random questions for a certification quiz (e.g., 10 questions)
router.get('/:certId', async (req, res) => {
    try {
        const questions = await Question.aggregate([
            { $match: { certification: new mongoose.Types.ObjectId(req.params.certId) } },
            { $sample: { size: 10 } }
        ]);
        // Don't send correctAnswer in a real production app before submission,
        // but for a learning mock test app, frontend might handle verification, or backend will.
        // We will send correct answer & explanation so frontend can instantly evaluate it as requested.
        res.json(questions);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Admin Route: Add a question
router.post('/question', async (req, res) => {
    try {
        const question = new Question(req.body);
        const createdQuestion = await question.save();
        res.status(201).json(createdQuestion);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Submit a quiz result
router.post('/submit', async (req, res) => {
    try {
        const { userId, certId, score, totalQuestions } = req.body;
        const testResult = new TestResult({
            user: userId,
            certification: certId,
            score,
            totalQuestions
        });
        await testResult.save();
        res.status(201).json(testResult);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get user scores
router.get('/results/:userId', async (req, res) => {
    try {
        const results = await TestResult.find({ user: req.params.userId }).populate('certification', 'title');
        res.json(results);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
