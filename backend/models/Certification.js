const mongoose = require('mongoose');

const certificateSchema = new mongoose.Schema({
    title: { type: String, required: true },
    category: { type: String, required: true }, // e.g., Cloud, Networking
    provider: { type: String, required: true }, // e.g., AWS, Azure
    description: { type: String },
    syllabus: [
        {
            topic: String,
            details: String
        }
    ],
    materials: [
        {
            title: String,
            type: { type: String, enum: ['video', 'pdf', 'notes'] },
            link: String
        }
    ]
});

module.exports = mongoose.model('Certification', certificateSchema);
