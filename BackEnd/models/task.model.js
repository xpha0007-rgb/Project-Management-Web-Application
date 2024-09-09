const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const taskSchema = new Schema({
    name: { type: String, required: true },
    storey_point: { type: Number, required: true},
    assignee: { type: String, required: true },
    priority: { 
        type: String, 
        required: true, 
        enum: ['Low', 'Medium', 'High', 'Urgent'], // Limits priority to specific values
        default: 'Medium' // Sets default priority
    },
    taskStatus: { 
        type: String, 
        required: true, 
        enum: ['Pending', 'In-progress', 'Completed'], // Limits status to specific states
        default: 'Pending'
    },
    type: { 
        type: String, 
        required: true, 
        enum: ['Bug', 'Task'] // Defines specific task types
    },
    description: { type: String, required: true },
    date: { 
        type: Date, 
        required: true, 
        default: Date.now // Defaults to current date if not provided
    },
    sprint: { 
        type: String, 
        default: 'not added to a sprint' // Default value indicating no sprint association
    },
    tag: {
        type: String,
        enum: ['Frontend', 'Backend', 'API', 'Database', 'UI'], // Limits tags to specific values
        default: null // Sets default to null
    }
}, {
    timestamps: true,
});

const Task = mongoose.model('Task', taskSchema);

module.exports = Task;
