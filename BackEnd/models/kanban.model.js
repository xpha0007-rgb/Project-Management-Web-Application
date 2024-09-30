const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const kanbanSchema = new Schema({
    notStarted:[{
        type: Schema.Types.ObjectId,
        ref: 'Task' // 'Task' refers to the Task schema
    }],
    inProgress:[{
        type: Schema.Types.ObjectId,
        ref: 'Task' // 'Task' refers to the Task schema
    }],
    completed:[{
        type: Schema.Types.ObjectId,
        ref: 'Task' // 'Task' refers to the Task schema
    }]
}, {
    timestamps: true,
});

const Kanban = mongoose.model('Kanban', kanbanSchema)

module.exports = Kanban;