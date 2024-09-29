const mongoose = require('mongoose');

const historyLogSchema = new mongoose.Schema({
    action: { 
        type: String, 
        enum: ['create', 'edit', 'delete'], 
        required: true 
    },
    entity: { 
        type: String, 
        enum: ['task', 'sprint'], 
        required: true 
    },
    entityId: { 
        type: mongoose.Schema.Types.ObjectId, 
        required: true 
    },
    userId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User', 
        required: true 
    },
    details: { 
        type: String, 
        required: true 
    }
}, { 
    timestamps: true 
});

const HistoryLog = mongoose.model('HistoryLog', historyLogSchema);

module.exports = HistoryLog;
