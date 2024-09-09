const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const taskSchema = new Schema({
    name: { type: String, required: true },
    story_point: { type: Number, required: true, min: 1 },
    assignee: { type: String, required: true },
    priority: { 
        type: String, 
        required: true, 
        enum: ['Low', 'Medium', 'High', 'Urgent'], 
        default: 'Low' 
    },
    taskStatus: { 
        type: String, 
        required: true, 
        enum: ['Pending', 'In-progress', 'Completed'], 
        default: 'Pending'
    },
    type: { 
        type: String, 
        required: true, 
        enum: ['Bug', 'Task'] 
    },
    description: { type: String, required: true },
    date: { 
        type: Date, 
        required: true, 
        default: Date.now 
    },
    sprint: { 
        type: String, 
        default: null // Default value is now null
    },
    tags: {
        type: [String], // Changed to an array of strings to store multiple tags
        enum: ['frontend', 'backend', 'api', 'database', 'ui'],
        default: [] // Default to an empty array
    },
    projectStage: {
        type: String,
        enum: ['Planning', 'Development', 'Testing', 'Integration'], 
        default: 'Planning' 
    }
}, {
    timestamps: true,
});

const Task = mongoose.model('Task', taskSchema);

module.exports = Task;
