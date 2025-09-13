const express = require('express');
const http = require('http');
const WebSocket = require('ws');

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

const PORT = process.env.PORT || 3007;

wss.on('connection', (ws) => {
    console.log('Client connected');

    ws.on("message", (message) => {
        const text = message.toString(); // Convert Buffer to string
        console.log("message:", text);

        // Broadcast the message as a string to all clients
        wss.clients.forEach((client) => {
            if (client.readyState === WebSocket.OPEN) {
                client.send(text); // Send plain string
            }
        });
    });

    ws.on('close', () => {
        console.log('Client disconnected');
    });
});

server.listen(PORT, () => {
    console.log(`Server is running on ws://localhost:${PORT}`);
});