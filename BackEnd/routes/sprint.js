const router = require('express').Router();
const Sprint = require('../models/sprint.model');
const History = require('../models/history.model');
const User = require('../models/user.model');
const Admin = require('../models/admin.model');

// Helper function to log history
const logHistory = (userId, actionType, resourceType, resourceId, resourceName, res) => {
    const newHistory = new History({
        userId: userId,  // Either from user or admin
        actionType: actionType,
        resourceType: resourceType,
        resourceId: resourceId,
        resourceName: resourceName
    });
    
    newHistory.save()
        .then(() => res.json(`${actionType} action logged!`))
        .catch(err => res.status(400).json('Error logging action: ' + err));
};

// Function to find a user or admin by username
const findUserOrAdmin = (username) => {
    return new Promise((resolve, reject) => {
        // First, check the User model
        User.findOne({ username: username })
            .then(user => {
                if (user) {
                    resolve(user);
                } else {
                    // If no user found, check the Admin model
                    Admin.findOne({ username: username })
                        .then(admin => {
                            if (admin) {
                                resolve(admin);
                            } else {
                                reject('User or Admin not found');
                            }
                        })
                        .catch(err => reject('Error finding admin: ' + err));
                }
            })
            .catch(err => reject('Error finding user: ' + err));
    });
};

// GET all sprints
router.route('/').get((req, res) => {
    Sprint.find()
        .then(sprints => res.json(sprints))
        .catch(err => res.status(400).json('Error: ' + err));
});

// POST to add a new sprint
router.route('/add').post((req, res) => {
    const username = req.headers['username'];  // Extract username from headers
    const sprintName = req.body.sprintName;
    const startDate = Date.parse(req.body.startDate);
    const endDate = Date.parse(req.body.endDate);
    const sprintStatus = req.body.sprintStatus;
    const tasks = [];

    const newSprint = new Sprint({
        sprintName,
        startDate,
        endDate,
        sprintStatus,
        tasks
    });

    newSprint.save()
        .then(sprint => {
            // Find the user or admin by username
            findUserOrAdmin(username)
                .then(user => {
                    // Log history after sprint is created
                    logHistory(user._id, 'CREATE', 'Sprint', sprint._id, sprint.sprintName, res);
                })
                .catch(err => res.status(400).json(err));
        })
        .catch(err => {
            console.error('Error saving sprint:', err);
            res.status(400).json(`Error: ${err.message}`);
        });
});

// GET sprint by ID
router.route('/:id').get((req, res) => {
    Sprint.findById(req.params.id)
        .populate('tasks')
        .then(sprint => {
            if (!sprint) {
                return res.status(404).json('Sprint not found');
            }
            if (!sprint.tasks || sprint.tasks.length === 0) {
                return res.status(404).json('No tasks found in this sprint');
            }
            res.json(sprint);
        })
        .catch(err => res.status(400).json('Error fetching sprint: ' + err.message));
});


// DELETE sprint by ID
router.route('/:id').delete((req, res) => {
    const username = req.headers['username'];  // Extract username from headers
    console.log('Username received for delete:', username);

    if (!username) {
        return res.status(400).json('Username is required');
    }

    Sprint.findByIdAndDelete(req.params.id)
        .then(deletedSprint => {
            if (!deletedSprint) return res.status(404).json('Sprint not found');

            // Find the user or admin by username
            findUserOrAdmin(username)
                .then(user => {
                    // Log history after sprint is deleted
                    logHistory(user._id, 'DELETE', 'Sprint', deletedSprint._id, deletedSprint.sprintName, res);
                })
                .catch(err => res.status(400).json(err));
        })
        .catch(err => res.status(400).json('Error: ' + err));
});

// PUT to update a sprint by ID
router.route('/update/:id').put((req, res) => {
    const username = req.headers['username'];  // Extract username from headers

    Sprint.findById(req.params.id)
        .then(sprint => {
            if (!sprint) return res.status(404).json('Sprint not found');

            // Update sprint fields
            sprint.sprintName = req.body.sprintName;
            sprint.startDate = Date.parse(req.body.startDate);
            sprint.endDate = Date.parse(req.body.endDate);
            sprint.sprintStatus = req.body.sprintStatus;

            sprint.save()
                .then(updatedSprint => {
                    // Find the user or admin by username
                    findUserOrAdmin(username)
                        .then(user => {
                            // Log history after sprint is updated
                            logHistory(user._id, 'UPDATE', 'Sprint', updatedSprint._id, updatedSprint.sprintName, res);
                        })
                        .catch(err => res.status(400).json(err));
                })
                .catch(err => res.status(400).json('Error updating sprint: ' + err));
        })
        .catch(err => res.status(400).json('Error finding sprint: ' + err));
});

router.route('/saveTask/:id').put((req, res) => {
    const username = req.headers['username'];  // Extract username from headers

    Sprint.findById(req.params.id)
        .then(sprint => {
            if (!sprint) return res.status(404).json('Sprint not found');

            sprint.tasks = req.body.tasks || sprint.tasks;

            sprint.save()
                .then(updatedSprint => {
                    // Find the user or admin by username
                    findUserOrAdmin(username)
                        .then(user => {
                            // Log history after sprint is updated with new tasks
                            logHistory(user._id, 'ADDED_TASKS', 'Sprint', updatedSprint._id, updatedSprint.sprintName, res);
                        })
                        .catch(err => res.status(400).json(err));

                    // No need to send a response here! It is already handled in logHistory.
                })
                .catch(error => {
                    res.status(500).json({
                        message: 'Error saving sprint',
                        error: error.message
                    });
                });
        })
        .catch(error => {
            res.status(500).json({
                message: 'Error finding sprint',
                error: error.message
            });
        });
});

module.exports = router;