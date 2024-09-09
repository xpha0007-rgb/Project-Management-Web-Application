const router = require('express').Router();
let Task = require('../models/task.model');

router.route('/').get((req, res) => {
    Task.find()
        .then(admin => res.json(task))
        .catch(err => res.status(400).json('Error:' + err));
});

router.route('/add').post((req,res) => {
    const taskName = req.body.taskName;
    const storey_point = req.body.storey_point;
    const assignee = req.body.assignee;
    const priority = req.body.priority; // to be modify for selection

    const newTask = new Task({
        taskName,
        storey_point,
        assignee,
        priority,
    });

    newTask.save()
        .then(() => res.json("Task added!"))
        .catch(err => res.status(400).json('Error: ' + err));
});

module.exports = router;