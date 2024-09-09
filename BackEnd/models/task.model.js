const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const taskSchema = new Schema({
    name: { type :String, required: true},
    storey_point: {type: Number, required: true},
    assignee : {type: String, required: true},
    priority : {type: String, required: true},
    taskStatus : {type:String,required: true},
    type :{type:String, required:true},
    description:{type:String, required:true},
    date:{type: Date, required:true},
    
},{
    timestamps : true,
})

const Admin = mongoose.model('Admin', adminSchema)

module.exports = Admin;