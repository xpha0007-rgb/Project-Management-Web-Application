const router = require('express').Router();
let Task = require('../models/task.model');

router.route('/').get((req, res) => {
    Task.find()
        .then(task => res.json(task))
        .catch(err => res.status(400).json('Error:' + err));
});

router.route('/add').post((req,res) => {
    const taskName = req.body.taskName;
    const storey_point = req.body.storey_point;
    const assignee = req.body.assignee;
    const priority = req.body.priority; // to be modify for selection
    const taskStatus = req.body.taskStatus;
    const type = req.body.type;
    const description = req.body.description
    const date = Date.parse(req.body.date); //to be modified

    const newTask = new Task({
        taskName,
        storey_point,
        assignee,
        priority,
        taskStatus,
        type,
        description,
        date,
    });

    newTask.save()
        .then(() => res.json("Task added!"))
        .catch(err => res.status(400).json('Error: ' + err));
});

router.route('/:id').get((req,res) => {
    Task.findById(req.params.id)
     .then(task=>res.json(task))
     .catch(err=>res.status(400).json('Error: '+ err));
});

router.router('/:id').delete((req,res) =>{
    Task.findByIdAndDelete(req.params.id)
     .then(() => res.json('Task deleted.'))
     .catch(err => res.status(400).json('Error: ' + err));
});

router.route('/update/:id').post((req,res) =>{
    Task.findById(req.params.id)
     .then(task =>{ 
        task.taskName = req.body.taskName;
        task.storey_point = req.body.storey_point;
        task.assignee = req.body.assignee;
        task.priority = req.body.priority;
        task.taskStatus = req.body.taskStatus
        task.type = req.body.type;
        task.description = req.body.description;
        task.date = Date.parse(req.body.date);

        task.save()
         .then(() => res.json('Task updated!'))
         .catch(err => res.status(400).json('Error: ' + err));
    })
    .catch(err => res.status(400).json('Error: ' + err));
});



module.exports = router;