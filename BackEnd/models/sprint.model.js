const mongoose = require('mongoose');
// const taskSchema = require('./task.model')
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
    tasks: [{
        type: Schema.Types.ObjectId,
        ref: 'Task' // 'Task' refers to the Task schema
    }]
    
}, {
    timestamps: true,
});

const Sprint = mongoose.model('Sprint', sprintSchema);

module.exports = Sprint;