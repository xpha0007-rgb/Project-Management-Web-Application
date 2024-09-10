const router = require('express').Router();
let Task = require('../models/task.model');

// GET all tasks
router.route('/').get((req, res) => {
    Task.find()
        .then(tasks => res.json(tasks))
        .catch(err => res.status(400).json('Error: ' + err));
});

// POST to add a new task
router.route('/add').post((req, res) => {
    const name = req.body.name;
    const story_point = req.body.story_point;
    const assignee = req.body.assignee;
    const priority = req.body.priority;
    const taskStatus = req.body.taskStatus;
    const type = req.body.type;
    const description = req.body.description;
    const date = req.body.date ? Date.parse(req.body.date) : Date.now();
    const sprint = req.body.sprint || null;
    const tags = req.body.tags || [];
    const projectStage = req.body.projectStage;
    const newTask = new Task({
        name,
        story_point,
        assignee,
        priority,
        taskStatus,
        type,
        description,
        date,
        sprint,
        tags,
        projectStage // Add this to the new Task object
    });

    newTask.save()
        .then(() => res.json("Task added!"))
        .catch(err => {
            console.error('Error saving task:', err);
            res.status(400).json(`Error: ${err.message}`);
        });
});

// GET task by ID
router.route('/:id').get((req, res) => {
    Task.findById(req.params.id)
        .then(task => res.json(task))
        .catch(err => res.status(400).json('Error: ' + err));
});

// DELETE task by ID
router.route('/:id').delete((req, res) => {
    Task.findByIdAndDelete(req.params.id)
        .then(() => res.json('Task deleted.'))
        .catch(err => res.status(400).json('Error: ' + err));
});

// PUT to update a task by ID
router.route('/update/:id').put((req, res) => { // Changed from post to put
    console.log('Updating Task ID:', req.params.id);  // Log task ID
    console.log('Received Data:', req.body);  // Log the task data  
    Task.findById(req.params.id)
        .then(task => {
            task.name = req.body.name;
            task.story_point = req.body.story_point;
            task.assignee = req.body.assignee;
            task.priority = req.body.priority;
            task.taskStatus = req.body.taskStatus;
            task.type = req.body.type;
            task.description = req.body.description;
            task.date = req.body.date ? Date.parse(req.body.date) : task.date;
            task.sprint = req.body.sprint || task.sprint;
            task.tags = req.body.tag || task.tag;
            task.projectStage = req.body.projectStage || task.projectStage;

            task.save()
                .then(() => res.json('Task updated!'))
                .catch(err => res.status(400).json('Error: ' + err));
        })
        .catch(err => res.status(400).json('Error: ' + err));
});

module.exports = router;
