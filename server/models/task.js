import mongoose, {Schema} from "mongoose";

const taskSchema = new Schema({
    title: {type: String, required: true},
    description: {type: String, required: true},
    date: {type: Date, default: new Date()},
    priority: {
        type: String, 
        default: "Low", 
        enum: ["Urgent", "High", "Medium", "Low"]},
    tag: {
        type: String, 
        default: " ", 
        enum: ["Frontend", "Backend", "Bug"]},
    isDeleted: {type: Boolean, default: false}
},{ timestamps: true}
);

const Task = mongoose.model("Task", taskSchema);

export default Task;