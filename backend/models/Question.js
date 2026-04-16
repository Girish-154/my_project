const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
    certification: { type: mongoose.Schema.Types.ObjectId, ref: 'Certification', required: true },
    text: { type: String, required: true },
    options: [{ type: String, required: true }],
    correctAnswer: { type: Number, required: true }, // Index of the correct option
    explanation: { type: String }
});

module.exports = mongoose.model('Question', questionSchema);
