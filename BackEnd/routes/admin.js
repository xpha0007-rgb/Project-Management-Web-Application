const router = require('express').Router();
let Admin = require('../models/admin.model');

// Route to get all admins
router.route('/').get((req, res) => {
    Admin.find()
        .then(admins => res.json(admins))
        .catch(err => res.status(400).json('Error: ' + err));
});

// Route to add a new admin
router.route('/add').post((req, res) => {
    const username = req.body.username;
    const password = req.body.password;
    const isAdmin = req.body.isAdmin !== undefined ? req.body.isAdmin : true; // Default to true if not provided

    const newAdmin = new Admin({ username, password, isAdmin });

    newAdmin.save()
        .then(() => res.json("Admin added!"))
        .catch(err => res.status(400).json('Error: ' + err));
});

module.exports = router;
