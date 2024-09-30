const express = require('express');
const router = express.Router();
const Sprint = require('../models/sprint.model');
const Kanban = require('../models/kanban.model');
const History = require('../models/history.model');
const User = require('../models/user.model');
const Admin = require('../models/admin.model');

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
            // Log history if needed
            res.status(201).json({ message: 'Kanban board created successfully', kanban });
        })
        .catch(err => {
            console.error('Error saving Kanban:', err);
            res.status(400).json({ message: 'Error saving Kanban', error: err.message });
        });
});

// Update an existing Kanban board
router.put('/saveKanban/:id', (req, res) => {
    Kanban.findById(req.params.id)
        .then(kanban => {
            if (!kanban) return res.status(404).json({ message: 'Kanban board not found' });

            kanban.notStarted = req.body.notStarted || kanban.notStarted;
            kanban.inProgress = req.body.inProgress || kanban.inProgress;
            kanban.completed = req.body.completed || kanban.completed;

            kanban.save()
                .then(updatedKanban => {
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
