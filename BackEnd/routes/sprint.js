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
router.route('/:id').delete(async (req, res) => {
    const username = req.headers['username'];
    console.log('Username received for delete:', username);

    // Check if username is provided
    if (!username) {
        return res.status(400).json({ message: 'Username is required' });
    }

    try {
        // Find and delete the sprint by ID
        const deletedSprint = await Sprint.findByIdAndDelete(req.params.id);
        // Check if the sprint exists
        if (!deletedSprint) {
            return res.status(404).json({ message: 'Sprint not found' });
        }

        // Find the user or admin
        const user = await findUserOrAdmin(username);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Log the deletion history
        await logHistory(user._id, 'DELETE', 'Sprint', deletedSprint._id, deletedSprint.sprintName);

        res.status(200).json({ message: 'Sprint deleted successfully' });
    } catch (err) {
        console.error('Error deleting sprint:', err); // Log the error for debugging
        res.status(500).json({ message: 'Error: ' + err.message });
    }
});



// PUT to update a sprint by ID
router.route('/update/:id').put((req, res) => {
    const { sprintStatus, endDate } = req.body;
    const username = req.headers['username'];

    if (!sprintStatus || !endDate || !username) {
        return res.status(400).json({ error: 'Missing required fields' });
    }

    Sprint.findById(req.params.id)
        .then(sprint => {
            if (!sprint) {
                console.log('Sprint not found:', req.params.id);
                return res.status(404).json({ error: 'Sprint not found' });
            }
            
            // Update sprint fields
            sprint.sprintStatus = sprintStatus;
            sprint.endDate = endDate;

            sprint.save()
                .then(() => res.json({ message: 'Sprint updated successfully' }))
                .catch(err => {
                    console.error('Error saving sprint:', err);
                    res.status(500).json({ error: 'Error saving sprint', details: err.message });
                });
        })
        .catch(err => {
            console.error('Error finding sprint:', err);
            res.status(500).json({ error: 'Error finding sprint', details: err.message });
        });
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