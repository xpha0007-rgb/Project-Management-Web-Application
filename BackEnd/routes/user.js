const router = require('express').Router();
let User = require('../models/user.model');
const jwt = require('jsonwebtoken');
const verifyToken = require('../middleware/authMiddleware'); // Import the middleware

const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret_key';

router.route('/').get((req, res) => {
    User.find()
        .then(users => res.json(users))
        .catch(err => res.status(400).json('Error: ' + err));
});

router.route('/add').post((req, res) => {
    const username = req.body.username;
    const userEmail= req.body.userEmail
    const password = req.body.password;
    const isAdmin = req.body.isAdmin !== undefined ? req.body.isAdmin : false; // Default to true if not provided

    const newUser = new User({ username, userEmail, password, isAdmin });

    newUser.save()
        .then(() => res.json("User added!"))
        .catch(err => res.status(400).json('Error: ' + err));
});

//get by username
router.route('/:username').get((req, res) => {
    User.findOne({ username: req.params.username })
        .then(user => res.json(user))
        .catch(err => res.status(400).json('Error: ' + err));
});

//delete user
router.route('/:username').delete((req, res) => {
    User.findOneAndDelete({username : req.params.username})
        .then(() => res.json('User deleted.'))
        .catch(err => res.status(400).json('Error: ' + err));
});

//update the user
router.route('/update/:username').put((req, res) => { // Changed from post to put
    console.log('Updating Username:', req.params.username);  // Log task ID
    console.log('Received Data:', req.body);  // Log the task data  
    User.findOne({ username: req.params.username })
        .then(user => {
            if (!user) {
                return res.status(404).json('User not found.');
            }
            user.username = req.body.username || user.username;
            user.userEmail = req.body.userEmail || user.userEmail;
            user.password = req.body.password || user.password;
            user.isAdmin = req.body.isAdmin !== undefined ? req.body.isAdmin : user.isAdmin;

            user.save()
                .then(() => res.json('User updated!'))
                .catch(err => res.status(400).json('Error: ' + err));
        })
        .catch(err => res.status(400).json('Error: ' + err));
});

// Route for admin login
router.route('/login').post(async (req, res) => {
    try {
        const { username, password } = req.body;

        // Find admin by username
        const user = await User.findOne({ username });
        if (!user) {
            return res.status(400).json('Invalid username or password.');
        }

        // Compare passwords directly
        if (user.password !== password) {
            return res.status(400).json('Invalid username or password.');
        }

        // Create JWT payload
        const payload = {
            id: user._id,
            username: user.username,
            isAdmin: user.isAdmin
        };

        // Sign token
        const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '1h' });

        res.json({ token });
    } catch (err) {
        res.status(500).json('Server error: ' + err.message);
    }
});

module.exports = router;