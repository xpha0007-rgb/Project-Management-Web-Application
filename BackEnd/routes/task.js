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
    const story_point = req.body.story_point; // Updated from storey_point to story_point
    const assignee = req.body.assignee;
    const priority = req.body.priority; // Expected to be one of the allowed enums
    const taskStatus = req.body.taskStatus;
    const type = req.body.type;
    const description = req.body.description;
    const date = req.body.date ? Date.parse(req.body.date) : Date.now(); // Parses date or sets to current date
    const sprint = req.body.sprint || null; // Defaults to null if not provided
    const tag = req.body.tag || []; // Defaults to None (null)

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
        tag
    });

    newTask.save()
        .then(() => res.json("Task added!"))
        .catch(err => {
            console.error('Error saving task:', err); // Log the exact error
            res.status(400).json(`Error: ${err.message}`); // Send detailed error message to frontend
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
            task.story_point = req.body.story_point; // Updated from storey_point to story_point
            task.assignee = req.body.assignee;
            task.priority = req.body.priority;
            task.taskStatus = req.body.taskStatus;
            task.type = req.body.type;
            task.description = req.body.description;
            task.date = req.body.date ? Date.parse(req.body.date) : task.date;
            task.sprint = req.body.sprint || task.sprint;
            task.tag = req.body.tag || task.tag;

            task.save()
                .then(() => res.json('Task updated!'))
                .catch(err => res.status(400).json('Error: ' + err));
        })
        .catch(err => res.status(400).json('Error: ' + err));
});

module.exports = router;
