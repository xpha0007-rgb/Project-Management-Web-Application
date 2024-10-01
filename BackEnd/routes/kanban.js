const express = require('express');
const router = express.Router();
const Sprint = require('../models/sprint.model');
const Kanban = require('../models/kanban.model');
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

// Get all Kanban boards
router.get('/', (req, res) => {
    Kanban.find()
        .then(kanban => res.json(kanban))
        .catch(err => res.status(400).json({ message: 'Error fetching Kanban boards', error: err.message }));
});

// Get tasks from a specific Kanban board's notStarted section
router.get('/:id/notStarted', (req, res) => {
    Kanban.findById(req.params.id)
        .populate('notStarted')
        .then(kanban => {
            if (!kanban) return res.status(404).json({ message: 'Kanban board not found' });
            res.status(200).json(kanban.notStarted);
        })
        .catch(err => res.status(400).json({ message: 'Error fetching notStarted tasks', error: err.message }));
});

// Get tasks from a specific Kanban board's inProgress section
router.get('/:id/inProgress', (req, res) => {
    Kanban.findById(req.params.id)
        .populate('inProgress')
        .then(kanban => {
            if (!kanban) return res.status(404).json({ message: 'Kanban board not found' });
            res.status(200).json(kanban.inProgress);
        })
        .catch(err => res.status(400).json({ message: 'Error fetching inProgress tasks', error: err.message }));
});

// Get tasks from a specific Kanban board's completed section
router.get('/:id/completed', (req, res) => {
    Kanban.findById(req.params.id)
        .populate('completed')
        .then(kanban => {
            if (!kanban) return res.status(404).json({ message: 'Kanban board not found' });
            res.status(200).json(kanban.completed);
        })
        .catch(err => res.status(400).json({ message: 'Error fetching completed tasks', error: err.message }));
});

// Add a new Kanban board
router.post('/add', (req, res) => {
    const username = req.headers['username'];
    const notStarted = [];
    const inProgress = [];
    const completed = [];

    const newKanban = new Kanban({ notStarted, inProgress, completed });

    newKanban.save()
        .then(kanban => {
            console.log(`Kanban board created by ${username}:`, kanban);

            // Find the user or admin by username
            findUserOrAdmin(username)
                .then(user => {
                    // Log history after Kanban board is created
                    logHistory(user._id, 'CREATE', 'Kanban', kanban._id, 'Kanban Board', res);
                })
                .catch(err => res.status(400).json('Error logging action: ' + err));

            res.status(201).json({ message: 'Kanban board created successfully', kanban });
        })
        .catch(err => {
            console.error('Error saving Kanban:', err);
            res.status(400).json({ message: 'Error saving Kanban', error: err.message });
        });
});

// Update an existing Kanban board
router.put('/saveKanban/:id', (req, res) => {
    const username = req.headers['username'];

    Kanban.findById(req.params.id)
        .then(kanban => {
            if (!kanban) return res.status(404).json({ message: 'Kanban board not found' });

            kanban.notStarted = req.body.notStarted || kanban.notStarted;
            kanban.inProgress = req.body.inProgress || kanban.inProgress;
            kanban.completed = req.body.completed || kanban.completed;

            kanban.save()
                .then(updatedKanban => {
                    // Find the user or admin by username
                    findUserOrAdmin(username)
                        .then(user => {
                            // Log history after Kanban board is updated
                            logHistory(user._id, 'UPDATE', 'Kanban', updatedKanban._id, 'Kanban Board', res);
                        })
                        .catch(err => res.status(400).json('Error logging action: ' + err));

                    res.json({ message: 'Kanban updated successfully', updatedKanban });
                })
                .catch(error => {
                    res.status(500).json({ message: 'Error saving Kanban', error: error.message });
                });
        })
        .catch(error => {
            res.status(500).json({ message: 'Error finding Kanban', error: error.message });
        });
});

module.exports = router;