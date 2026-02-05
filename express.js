const fs = require('fs');
const path = require('path');
const express = require('express');

const app = express();

app.use(express.urlencoded({ extended: false }));

app.get('/currenttime', function(req, res) {
    res.send("<h1>" + new Date().toISOString() + "</h1>");
});

app.get('/about', function(req, res) {
    res.send(`
        <form action="/store-data" method="POST">
            <label for="name">UserName:</label>
            <input type="text" name="username">
            <button>Submit</button>
        </form>
    `);
});

app.post('/store-data', function(req, res) {
    const userName = req.body.username;

    const filePath = path.join(__dirname, 'data', 'users.json');
    const fileData = fs.readFileSync(filePath);
    const exitusers = JSON.parse(fileData);

    exitusers.push({ username: userName });

    fs.writeFileSync(filePath, JSON.stringify(exitusers, null, 2));

    res.send('<h1>Username stored!</h1>');
});
    
app.get('/users', function(req, res) {
    const filePath = path.join(__dirname, 'data', 'users.json');
    const fileData = fs.readFileSync(filePath);
    const exitusers = JSON.parse(fileData);

    let responseData = '<h1>Registered Users</h1><ul>';

    for (const user of exitusers) {
        responseData += `<li>${user.username}</li>`;
    }

    responseData += '</ul>';

    res.send(responseData);
});
app.get('/users', function(req, res) {
    const filePath = path.join(__dirname, 'data', 'users.json');
    const fileData = fs.readFileSync(filePath);
    const exitusers = JSON.parse(fileData);

    let responseData = '<h1>Registered Users</h1><ul>';

    for (const user of exitusers) {
        responseData += `<li>${user.username}</li>`;
    }

    responseData += '</ul>';

    res.send(responseData);
});


app.listen(8000, () => {
    console.log("server running at http://localhost:8000");
});
