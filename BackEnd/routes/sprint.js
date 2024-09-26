const router = require('express').Router();
let Sprint = require('../models/sprint.model');

// GET all tasks
router.route('/').get((req, res) => {
    Sprint.find()
        .then(sprints => res.json(sprints))
        .catch(err => res.status(400).json('Error: ' + err));
});

// POST to add a new sprint
router.route('/add').post((req, res) => {
    const sprintName = req.body.sprintName;
    const startDate =  Date.parse(req.body.startDate);
    const endDate =  Date.parse(req.body.endDate);
    const sprintStatus = req.body.sprintStatus;
    const newSprint = new Sprint({
        sprintName,
        startDate,
        endDate,
        sprintStatus
    });

    newSprint.save()
        .then(() => res.json("Sprint added!"))
        .catch(err => {
            console.error('Error saving sprint:', err);
            res.status(400).json(`Error: ${err.message}`);
        });
});

// GET sprint by ID
router.route('/:id').get((req, res) => {
    Sprint.findById(req.params.id)
        .then(sprint => res.json(sprint))
        .catch(err => res.status(400).json('Error: ' + err));
});

// DELETE sprint by ID
router.route('/:id').delete((req, res) => {
    Sprint.findByIdAndDelete(req.params.id)
        .then(() => res.json('Sprint deleted.'))
        .catch(err => res.status(400).json('Error: ' + err));
});

// PUT to update a task by ID
router.route('/update/:id').put((req, res) => { // Changed from post to put
    console.log('Updating sprint ID:', req.params.id);  // Log task ID
    console.log('Received Data:', req.body);  // Log the task data  
    Sprint.findById(req.params.id)
        .then(sprint => {
            sprint.sprintName = req.body.sprintName;
            sprint.startDate = Date.parse(req.body.startDate);
            sprint.endDate = Date.parse(req.body.endDate);
            sprint.sprintStatus = req.body.sprintStatus;

            sprint.save()
                .then(() => res.json('Sprint updated!'))
                .catch(err => res.status(400).json('Error: ' + err));
        })
        .catch(err => res.status(400).json('Error: ' + err));
});

module.exports = router;