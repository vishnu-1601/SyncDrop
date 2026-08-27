const express = require('express');
const http = require('http');
const https = require('https');
const fs = require('fs');
const os = require('os');
const path = require('path');
const socketIo = require('socket.io');

// Import configuration and routing
const routes = require('./app/server/routes');
const SocketController = require('./app/server/SocketController');

// 1. Parse command line args
const args = {
    mode: 'prod',
    https: true,
    mongo: true,
    mongoauthenticate: true
};
process.argv.forEach((val) => {
    let [key, value] = val.split('=');
    if (value !== undefined) {
        if (value === 'true') value = true;
        if (value === 'false') value = false;
        args[key] = value;
    }
});

// 2. Load Config File
const jsonConfigFile = fs.readFileSync(path.join(__dirname, 'SyncDrop.config.json'), 'utf8');
const configFile = JSON.parse(jsonConfigFile);

// 3. Initialize Express
const app = express();

// Configure EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static assets from standard public folder
app.use(express.static(path.join(__dirname, 'public')));

// Middleware to inject config into templates
app.use((req, res, next) => {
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

    res.locals.config = configFile;
    res.locals.localIp = localIp;
    res.locals.manifest = {};
    try {
        res.locals.manifest = JSON.parse(fs.readFileSync(path.join(__dirname, 'public', 'dist', 'manifest.json'), 'utf8'));
    } catch (e) {}
    next();
});

// Use our extracted routes
app.use('/', routes);

// 4. Setup Server
let server;
if (args.https) {
    server = https.createServer({
        key: fs.readFileSync(configFile.ssl.key.toString(), 'utf8'),
        cert: fs.readFileSync(configFile.ssl.certificate.toString(), 'utf8')
    }, app);
} else {
    server = http.createServer(app, { pingTimeout: 5000, allowUpgrades: false, upgradeTimeout: 5000 });
}

// 5. Setup Socket.IO
const io = socketIo(server, {
    cors: {
        origin: configFile.socketio.cors,
        methods: ["GET", "POST"]
    }
});

// 6. Initialize SocketController
SocketController.__construct(args, configFile, io);

// 7. Listen
const port = process.env.PORT || configFile.socketio.server.port;
const host = process.env.RENDER ? '0.0.0.0' : configFile.socketio.server.host;

server.listen(port, host, () => {
    console.log(`\n===============================================================================================`);
    console.log(`--- SyncDrop                                                                                ---`);
    console.log(`---                                                                                         ---`);
    console.log(`--- listening on ${host}:${port}                                                            ---`);
    console.log(`===============================================================================================\n`);
});
