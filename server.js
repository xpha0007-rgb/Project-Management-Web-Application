// -----------------------------------
// Required Modules and Libraries
// -----------------------------------
const express = require('express');
const bodyParser = require('body-parser');
const { MongoClient } = require('mongodb');


// -----------------------------------
// Initialize Express App and Port
// -----------------------------------
const app = express();
const port = 3000;



// -----------------------------------
// MongoDB Connection Setup
// -----------------------------------
const url = 'mongodb://localhost:27017';  // MongoDB connection string (local)
const dbName = 'user_info';               // The name of your MongoDB database
let db;  // Variable to hold the MongoDB database connection



// -----------------------------------
// Connect to MongoDB and Start Server
// -----------------------------------
MongoClient.connect(url)
  .then(client => {
    db = client.db(dbName);  // Store the database connection
    console.log(`Connected to MongoDB: ${dbName}`);

    // Start the server only after the MongoDB connection is successful
    app.listen(port, () => {
      console.log(`Server running at http://localhost:${port}`);
    });
  })
  .catch(error => {
    console.error('Error connecting to MongoDB:', error);  // Log connection error
    process.exit(1);  // Exit the process if the connection fails
  });



 // -----------------------------------
// Middleware to Parse Incoming Requests
// -----------------------------------
app.use(bodyParser.json());  // Handle JSON-encoded request bodies
app.use(bodyParser.urlencoded({ extended: true }));  // Handle URL-encoded form data

// Serve static files (HTML, CSS) from the current directory
app.use(express.static(__dirname));



// -----------------------------------
// Login Route (POST /login)
// -----------------------------------
// This route handles login form submissions
app.post('/login', async (req, res) => {
  const { username, password } = req.body;  // Extract username and password from the form submission

  // Ensure the MongoDB database is connected
  if (!db) {
    return res.status(500).send('Database connection not established');
  }

  try {
    console.log('Checking credentials for:', username, password);  // Log the login attempt

    // Query MongoDB to find a user matching the provided username and password
    const user = await db.collection('users').findOne({ username, password });

    if (user) {
      console.log('Login successful for:', username);  // Log successful login
      res.status(200).send('Login successful!');  // Send success response
    } else {
      console.log('Invalid credentials for:', username);  // Log invalid login attempt
      res.status(401).send('Invalid username or password');  // Send error response for invalid login
    }
  } catch (err) {
    console.error('Error during login attempt:', err);  // Log any errors during login
    res.status(500).send('Internal server error');  // Send error response for server issues
  }
});
