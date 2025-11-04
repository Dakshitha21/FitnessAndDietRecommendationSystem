const express = require('express');
const mysql = require('mysql');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// MySQL Database Connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',        // Replace with your MySQL username
    password: '1234',        // Replace with your MySQL password
    database: 'fitness_system'
});

db.connect((err) => {
    if (err) {
        console.error('Error connecting to database:', err);
        return;
    }
    console.log('Connected to MySQL database');
});

// Login Route
app.post('/login', (req, res) => {
    const { username, password } = req.body;

    // Validate Input
    if (!username || !password) {
        return res.status(400).json({ error: 'Username and password are required' });
    }

    // Query to check user credentials
    const query = 'SELECT * FROM users WHERE username = ? AND password = ?';
    db.query(query, [username, password], (err, results) => {
        if (err) {
            console.error('Error during query:', err);
            return res.status(500).json({ error: 'Internal server error' });
        }

        if (results.length > 0) {
            // Successful Login
            res.status(200).json({ message: 'Login successful' });
        } else {
            // Invalid Credentials
            res.status(401).json({ error: 'Invalid username or password' });
        }
    });
});

// Start the Server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
