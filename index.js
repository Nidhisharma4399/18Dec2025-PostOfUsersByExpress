const express = require('express');
const app = express();
const port = 3000;
app.use(express.json());

// Create a new item
app.post('/api/auth/local/register', (req, res) => {
    const { username, password } = req.body;
    // Here you would normally add code to save the user to a database
    console.log(req.body);
    res.status(201).json({ message: `User ${username} registered successfully.` });
});

// Get all items
app.get('/', (req, res) => {
    res.status(200).json({ message: 'Welcome to the API' });
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
