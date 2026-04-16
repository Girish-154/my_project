const express = require('express');
const router = express.Router();
const Certification = require('../models/Certification');

// Get all certifications
router.get('/', async (req, res) => {
    try {
        const certs = await Certification.find({});
        res.json(certs);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get specific certification details
router.get('/:id', async (req, res) => {
    try {
        const cert = await Certification.findById(req.params.id);
        if (cert) {
            res.json(cert);
        } else {
            res.status(404).json({ message: 'Certification not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Admin Route: Add certification
router.post('/', async (req, res) => {
    try {
        const cert = new Certification(req.body);
        const createdCert = await cert.save();
        res.status(201).json(createdCert);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
