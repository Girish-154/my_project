const mongoose = require('mongoose');

const testResultSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    certification: { type: mongoose.Schema.Types.ObjectId, ref: 'Certification', required: true },
    score: { type: Number, required: true },
    totalQuestions: { type: Number, required: true },
    date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('TestResult', testResultSchema);
