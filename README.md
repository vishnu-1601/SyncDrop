<div align="center">
  <img src="public/images/syncdrop-logo.png" alt="SyncDrop logo" width="180" />

  # SyncDrop

  **Move text and passwords between your devices with a quick QR-code pairing flow.**

  [![Node.js](https://img.shields.io/badge/Node.js-runtime-339933?logo=nodedotjs&logoColor=white)](https://nodejs.org/)
  [![Express](https://img.shields.io/badge/Express-5.x-000000?logo=express&logoColor=white)](https://expressjs.com/)
  [![Socket.IO](https://img.shields.io/badge/Socket.IO-4.x-010101?logo=socketdotio&logoColor=white)](https://socket.io/)
  [![Parcel](https://img.shields.io/badge/Parcel-2.x-bb4b?logo=parcel&logoColor=white)](https://parceljs.org/)
  [![License](https://img.shields.io/badge/license-not%20specified-lightgrey)](#license)

  [Live Demo](https://syncdrop-fc6w.onrender.com)
</div>

---

## Overview

SyncDrop is a browser-based utility for transferring text and password snippets from one device to another. It pairs a host device and a sender device using a session-specific QR code, then transfers submitted content through a real-time Socket.IO connection.

It is useful when you need to move a link, note, code snippet, or password from your phone to your computer without manually retyping it.

### Key Features

- **QR-code pairing:** The host device generates a unique session token and displays a QR code for the sender device to scan.
- **Real-time transfer:** Socket.IO delivers submitted content to the paired host without requiring a page refresh.
- **Text mode:** Send text snippets, links, notes, or other plain-text content.
- **Password mode:** Enter a password in a masked input and use the visibility toggle to check it before sending.
- **Masked password display:** Passwords are displayed as bullet characters on the receiving device.
- **Clipboard support:** Copy the received raw text or password to the host device's clipboard.
- **Clear received content:** Remove the currently displayed item from the receiver interface.
- **Browser-based workflow:** Use the application from devices with a modern browser; no dedicated mobile application is required.

## Tech Stack & Architecture

| Component | Technology | Responsibility |
|---|---|---|
| Runtime | Node.js | Runs the application server |
| Backend | Express 5 | Serves the built frontend and exposes the local-IP endpoint |
| Real-time communication | Socket.IO 4 | Connects devices and transfers data between session rooms |
| Frontend bundler | Parcel 2 | Builds the frontend assets |
| Frontend | HTML, CSS, JavaScript | Provides sender and receiver interfaces |
| QR generation | `qrcode-generator` | Creates the pairing QR code |
| Socket client | `socket.io-client` | Connects the browser to the Socket.IO server |
| Icons | Font Awesome | Supplies icon assets |
| Clipboard | Browser Clipboard API | Copies received content |

### How the application works

1. The host opens SyncDrop without a token in the URL.
2. The browser generates a unique session token and joins a Socket.IO room with that token.
3. The host displays a QR code containing the application URL and session token.
4. The sender scans the QR code and opens the URL containing the token.
5. The sender joins the same Socket.IO room and chooses Text or Password mode.
6. When the sender submits content, the server forwards it to the other socket in that room.
7. The host displays the received content. Password content is masked in the interface and can be copied using the clipboard button.

```text
             Host device (PC)
                    |
             Open SyncDrop
                    |
          Generate session token
                    |
             Display QR code
                    |
                    | Scan QR
                    v
             Sender device
                    |
           Open URL with token
                    |
            Join Socket.IO room
                    |
             Send text/password
                    |
                    v
             Express + Socket.IO
                    |
          Forward to matching room
                    |
                    v
             Host device (PC)
             Display / Copy / Clear
```

> [!NOTE]
> The server forwards data in real time and does not implement a persistent message database in the supplied code. The receiver's current item is held in browser memory.

> [!WARNING]
> Password masking is a display feature, not encryption. The supplied implementation does not add application-level end-to-end encryption or password encryption. Use the deployed HTTPS endpoint rather than an unencrypted network connection, and avoid treating SyncDrop as a dedicated password manager or secure credential vault.

## Prerequisites & Installation

Make sure the following tools are installed:

- [Node.js](https://nodejs.org/) and npm
- [Git](https://git-scm.com/) (for cloning the repository)
- A modern browser on both devices

The project does not specify a minimum Node.js version. Use a currently supported Node.js release.

### 1. Clone the repository

```bash
git clone https://github.com/SebastianKersten/SyncDrop.git
cd SyncDrop
```

### 2. Install dependencies

```bash
npm install
```

### 3. Build the frontend

Parcel bundles the frontend from `src/index.html` into the `dist/` directory.

```bash
npm run build
```

### 4. Start the server

```bash
npm start
```

By default, the server listens on port `3000`.

Open the application at:

```text
http://localhost:3000
```

> [!TIP]
> To test on a local network, open SyncDrop on the host computer and scan its QR code from a phone connected to the same reachable network. The application uses `/api/ip` to obtain a non-internal IPv4 address when the host page is opened through `localhost`.

## Configuration

The backend reads one environment variable:

| Variable | Required | Description | Example |
|---|---|---|---|
| `PORT` | No | Port used by the Express/HTTP server. Defaults to `3000` when unset. | `3000` |

No `.env` file is required by the supplied code. If you want to set `PORT` locally, you can provide it through your shell.

**Windows PowerShell**

```powershell
$env:PORT = "3000"
npm start
```

**macOS / Linux**

```bash
PORT=3000 npm start
```

> [!NOTE]
> On Render, the platform supplies the `PORT` environment variable. No hard-coded production port is needed.

## Usage

### Using the deployed application

Open the live deployment:

**[https://syncdrop-fc6w.onrender.com](https://syncdrop-fc6w.onrender.com)**

1. Open the link on the device that will receive the content (for example, your PC).
2. Wait for the QR code to appear.
3. Scan the QR code with the device that will send the content.
4. Select **Text** or **Password**.
5. Enter or paste the content and select **Send Securely**.
6. On the host device, use **Copy to Clipboard** to copy the received value, or **Clear** to remove it from the screen.

### Running locally

```bash
npm install
npm run build
npm start
```

Then visit `http://localhost:3000`.

### HTTP endpoint

#### `GET /api/ip`

Returns a non-internal IPv4 address detected from the host machine's network interfaces. The frontend uses this endpoint when it is opened through `localhost`, so a phone on the same local network can connect using the host computer's network address.

**Example response:**

```json
{
  "ip": "192.168.1.10"
}
```

The returned address depends on the host machine's network configuration.

### Socket.IO events

The client and server communicate using these events:

| Event | Direction | Purpose |
|---|---|---|
| `join_room` | Client → Server | Joins the room identified by the session token |
| `send_data` | Sender → Server | Sends text or password content with its token and type |
| `receive_data` | Server → Receiver | Delivers the submitted content to the other socket in the room |

**`send_data` payload:**

```json
{
  "token": "session-token",
  "type": "text",
  "text": "Hello from my phone"
}
```

For password mode, `type` is `"password"` and `text` contains the submitted password.

**`receive_data` payload:**

```json
{
  "type": "text",
  "text": "Hello from my phone"
}
```

> [!NOTE]
> The session token is generated in the browser with `crypto.randomUUID()`. The server uses it as the Socket.IO room identifier. The supplied implementation does not include user accounts, persistent transfer history, or a separate authentication system.

## Project Structure

```text
SyncDrop/
├── app.js                  # Express server and Socket.IO event handlers
├── package.json            # Project metadata, scripts, and dependencies
├── package-lock.json       # Locked npm dependency tree
├── .gitignore
├── .gitattributes
├── public/
│   ├── css/
│   │   └── style.css       # Static stylesheet
│   ├── fonts/              # Font assets
│   └── images/             # Logos and image assets
├── src/
│   ├── index.html          # Frontend entry page and UI markup
│   ├── css/
│   │   └── style.css       # Frontend stylesheet
│   └── js/
│       └── app.js          # QR generation, sender/receiver logic, Socket.IO client
└── dist/                   # Parcel build output (generated)
```

## Deployment

The project can be deployed to a Node.js hosting service such as Render.

For the supplied Render deployment, use:

| Setting | Value |
|---|---|
| Build Command | `npm install && npm run build` |
| Start Command | `npm start` |

The server listens on the `PORT` value provided by the hosting platform.

Live application: **[SyncDrop on Render](https://syncdrop-fc6w.onrender.com)**

## Contributing

Contributions and improvements are welcome.

1. Fork the repository.
2. Create a feature branch:

   ```bash
   git checkout -b feature/your-feature
   ```

3. Make your changes and test the application locally.
4. Build the frontend to check the Parcel build:

   ```bash
   npm run build
   ```

5. Commit and push your changes:

   ```bash
   git add .
   git commit -m "Describe your change"
   git push origin feature/your-feature
   ```

6. Open a pull request describing the change and its purpose.

## License

The supplied `package.json` contains the license value `Copyright by The Social Code Repository`, but the project archive does not include a separate license file. Confirm the intended license with the project owner before redistributing the project.
