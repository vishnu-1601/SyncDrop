# SyncDrop

**Frictionless sharing between devices**

SyncDrop helps you securely send passwords and text snippets from your phone, laptop, or tablet to another device. No more painstakingly typing in your password character by character, sending yourself sensitive credentials via email, or struggling with USB sticks. As long as you have a browser, you are ready to share.

## Features

- 🔑 **Secure Password Transfer**:
  - **Sender-Side Eye Toggle**: Type or paste your password in a protected input field with an interactive eye icon to show/hide characters and verify accuracy before transmitting.
  - **Receiver-Side Screen Protection**: Received passwords remain masked on-screen with bullet dots (`••••••••`) to prevent shoulder-surfing and screen-peeking.
  - **Direct Clipboard Copy**: Clicking "Copy to Clipboard" copies the actual raw password directly to your system clipboard, ready to paste into login forms.
- 📝 **Frictionless Text Sharing**: Easily send links, notes, error logs, or code snippets across devices without leaving history in messaging apps.
- ⚡ **Instant Pairing**: Host machine displays a unique QR code; scan it with your phone camera to pair over a real-time Socket.IO connection.
- 🔒 **Privacy-First**: No data is permanently stored on the server.

---

## How does it work?

1. Open SyncDrop on your host machine (PC). A unique QR code is generated for your session.
2. Scan the QR code with your phone or secondary device.
3. Choose **Text** or **Password** mode.
4. If in Password mode, enter your custom password and toggle the eye icon to verify it.
5. Click **Send Securely**.
6. The host machine receives the data instantly. Passwords arrive securely hidden with dots—simply click **Copy to Clipboard** to use it.

---

# How to run the project locally / on a server

#### Step 1 - Install dependencies
```bash
npm install
```

#### Step 2 - Build the frontend
The project uses Parcel for frontend bundling:
```bash
npm run build
```

#### Step 3 - Start the server
In your root directory, start the Node.js server:
```bash
npm start
```
By default, the server runs on port `3000` (or `PORT` defined in your environment).

#### Deployment (e.g. Render)
If you deploy to **Render**, set the Build and Start commands:
- **Build Command**: `npm install && npm run build`
- **Start Command**: `npm start`
(Render automatically manages HTTPS and port assignment).