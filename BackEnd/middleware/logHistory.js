const HistoryLog = require('../models/history.model');

const logHistory = async (action, entity, entityId, userId, details) => {
    const log = new HistoryLog({
        action,
        entity,
        entityId,
        userId,
        details
    });

    try {
        await log.save();
    } catch (error) {
        console.error('Error logging history:', error);
    }
};

module.exports = logHistory;
