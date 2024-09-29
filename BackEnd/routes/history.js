const express = require('express');
const router = express.Router();
const HistoryLog = require('../models/history.model');
const mongoose = require('mongoose');

// Log History Function
const logHistory = async (action, entity, entityId, userId, details) => {
    console.log('Attempting to save history log:', { action, entity, entityId, userId, details });

    // Ensure entityId and userId are valid MongoDB ObjectIds
    if (!mongoose.Types.ObjectId.isValid(entityId) || !mongoose.Types.ObjectId.isValid(userId)) {
        console.error('Invalid ObjectId for entityId or userId');
        return;
    }

    const log = new HistoryLog({
        action,
        entity,
        entityId,
        userId,
        details
    });

    try {
        await log.save();
        console.log('History log saved successfully');
    } catch (error) {
        console.error('Error logging history:', error);
    }
};

// GET all history logs
router.get('/', async (req, res) => {
    try {
        const logs = await HistoryLog.find().populate('userId', 'username'); // Fetch logs with user info
        res.json(logs);
    } catch (error) {
        res.status(500).json({ error: 'Error fetching history logs' });
    }
});

// Export both the router and logHistory function
module.exports = router;
module.exports.logHistory = logHistory;