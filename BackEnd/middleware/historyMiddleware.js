const HistoryLog = require('../models/history.model');
const mongoose = require('mongoose');

const logHistory = async (action, entity, entityId, username, details) => {
    console.log('Attempting to save history log:', { action, entity, entityId, username, details });

    if (!entityId || !username) {
        console.error('Invalid entityId or username');
        return;
    }

    const log = new HistoryLog({
        action,
        entity,
        entityId,
        username,
        details
    });

    try {
        await log.save();
        console.log('History log saved successfully');
    } catch (error) {
        console.error('Error logging history:', error);
    }
};

module.exports = logHistory;
