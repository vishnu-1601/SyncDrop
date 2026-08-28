const express = require('express');
const http = require('http');
const path = require('path');
const socketIo = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});

// Serve the static frontend built by Parcel
app.use(express.static(path.join(__dirname, 'dist')));

// Also serve public files just in case
app.use(express.static(path.join(__dirname, 'public')));

// Endpoint to get the local network IP for the QR code
app.get('/api/ip', (req, res) => {
    const os = require('os');
    let localIp = '127.0.0.1';
    const interfaces = os.networkInterfaces();
    for (const name of Object.keys(interfaces)) {
        for (const iface of interfaces[name]) {
            if (iface.family === 'IPv4' && !iface.internal) {
                localIp = iface.address;
                break;
            }
        }
    }
    // If deployed on Render, we want to use the actual host, but for local testing, we use the local IP
    res.json({ ip: localIp });
});

io.on('connection', (socket) => {
    console.log('New client connected:', socket.id);

    // Both PC and Phone join a "room" identified by the unique token
    socket.on('join_room', (token) => {
        socket.join(token);
        console.log(`Socket ${socket.id} joined room ${token}`);
    });

    // When the phone sends data, broadcast it to the PC in the same room
    socket.on('send_data', (data) => {
        const token = data?.token;
        const payload = typeof data === 'object' && data !== null && data.text !== undefined
            ? { text: data.text, type: data.type || 'text' }
            : { text: data, type: 'text' };
        console.log(`Data (${payload.type}) sent to room ${token}`);
        // Broadcast to everyone in the room (which is just the PC)
        socket.to(token).emit('receive_data', payload);
    });

    socket.on('disconnect', () => {
        console.log('Client disconnected:', socket.id);
    });
});

// Use PORT from environment (Render injects this automatically) or fallback to 3000
const port = process.env.PORT || 3000;

server.listen(port, () => {
    console.log(`\n=========================================`);
    console.log(`--- SyncDrop Backend Running          ---`);
    console.log(`--- Listening on port ${port}              ---`);
    console.log(`=========================================\n`);
});
