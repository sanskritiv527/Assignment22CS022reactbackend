const http = require('http');
const fs = require('fs');
const path = require('path');
const cors = require('cors'); // Import the cors middleware

const usersFilePath = path.join(__dirname, 'users.json');

// Helper function to read users from the JSON file
function readUsers() {
    try {
        if (!fs.existsSync(usersFilePath)) {
            return [];
        }
        const data = fs.readFileSync(usersFilePath, 'utf8');
        return data ? JSON.parse(data) : [];
    } catch (error) {
        console.error("Error reading or parsing users.json:", error);
        return [];
    }
}

// Helper function to write users to the JSON file
function writeUsers(users) {
    try {
        fs.writeFileSync(usersFilePath, JSON.stringify(users, null, 2), 'utf8');
    } catch (error) {
        console.error("Error writing to users.json:", error);
    }
}

// Create a CORS middleware instance
const corsHandler = cors({
    origin: '*', // Allow all origins for development. For production, restrict this.
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type'],
});

const server = http.createServer((req, res) => {
    // Use the CORS handler for all incoming requests
    corsHandler(req, res, () => {
        // --- Signup Endpoint ---
        if (req.url === '/signup' && req.method === 'POST') {
            let body = '';
            req.on('data', chunk => {
                body += chunk.toString();
            });
            req.on('end', () => {
                try {
                    const { username, password } = JSON.parse(body);

                    if (!username || !password) {
                        res.writeHead(400, { 'Content-Type': 'application/json' });
                        res.end(JSON.stringify({ message: 'Username and password are required.' }));
                        return;
                    }

                    const users = readUsers();
                    if (users.find(user => user.username === username)) {
                        res.writeHead(409, { 'Content-Type': 'application/json' });
                        res.end(JSON.stringify({ message: 'Username already exists.' }));
                        return;
                    }

                    users.push({ username, password });
                    writeUsers(users);

                    res.writeHead(201, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify({ message: 'Signup successful! You can now log in.' }));
                } catch (e) {
                    res.writeHead(400, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify({ message: 'Invalid data format.' }));
                }
            });
        }
        // --- Login Endpoint ---
        else if (req.url === '/login' && req.method === 'POST') {
            let body = '';
            req.on('data', chunk => {
                body += chunk.toString();
            });
            req.on('end', () => {
                try {
                    const { username, password } = JSON.parse(body);
                    const users = readUsers();
                    const user = users.find(u => u.username === username && u.password === password);

                    if (user) {
                        res.writeHead(200, { 'Content-Type': 'application/json' });
                        res.end(JSON.stringify({ message: 'Login successful! Welcome.' }));
                    } else {
                        res.writeHead(401, { 'Content-Type': 'application/json' });
                        res.end(JSON.stringify({ message: 'Invalid username or password.' }));
                    }
                } catch (e) {
                    res.writeHead(400, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify({ message: 'Invalid data format.' }));
                }
            });
        }
        // --- Handle all other requests ---
        else {
            res.writeHead(404, { 'Content-Type': 'text/plain' });
            res.end('Not Found. This server is for API use only.');
        }
    });
});

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Gatekeeper server running at http://localhost:${PORT}`);
});
