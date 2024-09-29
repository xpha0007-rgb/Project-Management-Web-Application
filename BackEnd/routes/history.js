const express = require('express');
const router = express.Router();
const HistoryLog = require('../models/historyLog.model'); // Assuming you have a model for history logs

// GET all history logs
router.get('/', async (req, res) => {
    try {
    const logs = await HistoryLog.find().populate('userId', 'username'); // Fetch logs with user info
    res.json(logs);
    } catch (error) {
    res.status(500).json({ error: 'Error fetching history logs' });
    }
});

module.exports = router;
