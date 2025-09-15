const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

const users = [];
let nextId = 1;

app.post('/users', (req, res) => {
    const { name, email, age } = req.body;
    if (name === undefined|| email === undefined || age === undefined) {
        return res.status(400).json({ message: "Name, Email and Age are required" });
    }
    if (typeof age !== 'number') {
    return res.status(400).json({ message: "Age must be a number" });
}


    const user = { id: nextId++, name, email, age };
    users.push(user);
    res.status(201).json(user);
});

app.get('/users', (req, res) => {
    res.json(users);
});

app.get('/users/:id', (req, res) => {
    const user = users.find(u => u.id === parseInt(req.params.id));
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(users);
});

app.put('/users/:id', (req, res) => {
    const user = users.find(u => u.id === parseInt(req.params.id));
    if (!user) return res.status(404).json({ message: "User not found" });

    const { name, email, age } = req.body;
    if (name !== undefined) user.name = name;
    if (email !== undefined) user.email = email;
    if (age !== undefined) user.age = age;

    res.json(user);
});

app.delete('/users/:id', (req, res) => {
    const index = users.findIndex(u => u.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).json({ message: "User not found" });

    users.splice(index, 1); 
    res.json({ message: "User deleted successfully" });
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
