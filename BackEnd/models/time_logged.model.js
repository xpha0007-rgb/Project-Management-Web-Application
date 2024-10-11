const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const timeLoggedSchema = new Schema({
    sprintId: {
        type: Schema.Types.ObjectId,
        ref: 'Sprint',
        required: true
    },
    time: {
        type: String, // Storing time as string (e.g., "02:05:30" for 2 hours, 5 minutes, 30 seconds)
        required: true
    }
}, {
    timestamps: true
});

const TimeLogged = mongoose.model('TimeLogged', timeLoggedSchema);
module.exports = TimeLogged;
