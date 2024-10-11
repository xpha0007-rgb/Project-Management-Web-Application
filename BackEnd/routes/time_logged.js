const express = require('express');
const router = express.Router();
const TimeLogged = require('../models/time_logged.model'); // Ensure you have this model
const mongoose = require('mongoose'); // Import mongoose to use ObjectId
const { ObjectId } = require('mongoose').Types;

// GET route to fetch time logs
router.get('/logs/:sprintId', async (req, res) => {
    console.log('GET request received for sprint ID:', req.params.sprintId);
    try {
      if (!ObjectId.isValid(req.params.sprintId)) {
        return res.status(400).json({ message: 'Invalid sprint ID format.' });
      }
  
      const timeLogs = await TimeLogged.find({ sprintId: req.params.sprintId });
      console.log('Time logs found:', timeLogs);
  
      if (timeLogs.length === 0) {
        return res.status(404).json({ message: 'No logs found for the specified sprint ID.' });
      }
  
      res.json(timeLogs);
    } catch (error) {
      console.error('Error fetching time logs:', error);
      res.status(500).json({ message: 'Error fetching time logs', error: error.message });
    }
  });

// POST route to log time
router.post('/log/:sprintId', async (req, res) => {
    const { time, userId, username } = req.body; // Extract additional fields if needed
    const { sprintId } = req.params;
  
    try {
      // Validate sprintId format
      if (!mongoose.Types.ObjectId.isValid(sprintId)) {
        return res.status(400).json({ message: 'Invalid sprint ID format.' });
      }
  
      const newTimeLogged = new TimeLogged({
        sprintId: new mongoose.Types.ObjectId(sprintId), // Corrected to use 'new'
        time,
        userId: userId ? mongoose.Types.ObjectId(userId) : null,
        username
      });
  
      await newTimeLogged.save();
      res.status(201).json({ message: 'Time logged successfully', details: newTimeLogged });
    } catch (error) {
      console.error('Error logging time:', error);
      res.status(500).json({ message: 'Error logging time', error: error.message });
    }
  });
  
  module.exports = router;