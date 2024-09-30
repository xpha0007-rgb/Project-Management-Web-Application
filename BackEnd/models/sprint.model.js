const mongoose = require('mongoose');
<<<<<<< HEAD
const taskSchema = require('./task.model');
<<<<<<< HEAD
=======

>>>>>>> 300aad9e1a55c860224c8dc7cc1af6c9e8f0646a
=======

>>>>>>> parent of 05c60f4 (- added task schema)
const Schema = mongoose.Schema;

const sprintSchema = new Schema({
    sprintName: {
        type: String,
        required: true,
        trim: true
    },
    startDate: {
        type: Date,
        required: true
    },
    endDate: {
        type: Date,
        required: true
    },
    sprintStatus: {
        type: String,
        required: true, 
        enum: ['Not started', 'In progress', 'Completed'], 
        default: 'Not started'
    },
    tasks: {
        type: [taskSchema], 
        default: []
    }
    
}, {
    timestamps: true,
});

const Sprint = mongoose.model('Sprint', sprintSchema);

module.exports = Sprint;