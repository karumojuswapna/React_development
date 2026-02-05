const fs = require("fs");
const path = require("path");
const express = require("express");

const app = express();

app.use(express.urlencoded({ extended: false }));

// 🏠 Home Page
app.get("/", (req, res) => {
    res.send(`
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css">

        <div class="container mt-5 text-center">
            <h1 class="mb-4">Welcome to the App</h1>
            <a class="btn btn-primary btn-lg me-3" href="/register">Register</a>
            <a class="btn btn-success btn-lg" href="/login">Login</a>
        </div>
    `);
});

// 📝 Register Page
app.get("/register", (req, res) => {
    res.send(`
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css">

        <div class="container mt-5">
            <div class="col-md-4 offset-md-4">
                <div class="card shadow p-4">
                    <h2 class="text-center mb-4">Register</h2>

                    <form action="/register" method="POST">
                        <label class="form-label">Username</label>
                        <input type="text" class="form-control mb-3" name="username" required>

                        <label class="form-label">Password</label>
                        <input type="password" class="form-control mb-4" name="password" required>

                        <button class="btn btn-primary w-100">Register</button>
                    </form>
                </div>
            </div>
        </div>
    `);
});


app.post("/register", (req, res) => {
    const { username, password } = req.body;

    const filePath = path.join(__dirname, "data", "users.json");
    const users = JSON.parse(fs.readFileSync(filePath));

    users.push({ username, password });

    fs.writeFileSync(filePath, JSON.stringify(users, null, 2));

    res.send(`
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css">

        <div class="container mt-5 text-center">
            <h1 class="text-success">Registration Successful!</h1>
            <a class="btn btn-primary mt-3" href="/login">Go to Login</a>
        </div>
    `);
});


app.get("/login", (req, res) => {
    res.send(`
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css">

        <div class="container mt-5">
            <div class="col-md-4 offset-md-4">
                <div class="card shadow p-4">
                    <h2 class="text-center mb-4">Login</h2>

                    <form action="/login" method="POST">
                        <label class="form-label">Username</label>
                        <input type="text" class="form-control mb-3" name="username" required>

                        <label class="form-label">Password</label>
                        <input type="password" class="form-control mb-4" name="password" required>

                        <button class="btn btn-success w-100">Login</button>
                    </form>
                </div>
            </div>
        </div>
    `);
});

app.post("/login", (req, res) => {
    const { username, password } = req.body;

    const filePath = path.join(__dirname, "data", "users.json");
    const users = JSON.parse(fs.readFileSync(filePath));

    const user = users.find(
        (u) => u.username === username && u.password === password
    );

    if (user) {
        res.send(`
            <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css">

            <div class="container mt-5 text-center">
                <h1 class="text-success">Welcome, ${username}!</h1>
                <a class="btn btn-secondary mt-3" href="/">Home</a>
            </div>
        `);
    } else {
        res.send(`
            <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css">

            <div class="container mt-5 text-center">
                <h1 class="text-danger">Invalid Login</h1>
                <a class="btn btn-warning mt-3" href="/login">Try Again</a>
            </div>
        `);
    }
});

app.listen(3000, () => console.log("Server running at http://localhost:3000"));
