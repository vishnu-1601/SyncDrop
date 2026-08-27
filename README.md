# SyncDrop

**Frictionless sharing between devices**

SyncDrop helps you securely send a password or text snippet from one phone, laptop, or tablet to another device. No more painstakingly typing in your password character by character, sending yourself pieces of text via email, or struggling with USB sticks. As long as you have a browser, you are ready to start sharing text data between devices.

## How does it work?
The QR code is generated specifically for you on the host machine. Scan it by pointing your phone’s camera at it (most of them have a QR scanner built-in) to set up the connection and start sharing instantly over a secure Socket.IO connection.

## What can I use it for?
- **Securely-share passwords** - No more sharing your passwords via WhatsApp, email, text message, or – even worse – writing it down on a piece of paper.
- **Easily-share text snippets** - Share snippets of texts, suggestions for messages, a paragraph of an email or document, a piece of code, an error message, etc.

## Your data is yours and yours alone
Your data is sent over a secure connection, is end-to-end encrypted via NaCl cryptography, and no data is stored permanently on the server. The connection between your devices is strictly peer-to-peer over the central Node server.

---

# How to run the project locally / on a server

#### Step 1 - Setup your config file
Make a duplicate of `SyncDrop.config.json-dist`, name it `SyncDrop.config.json` and adjust the port bindings if necessary.

#### Step 2 - Build the frontend
If you make any changes to the client-side JavaScript or SCSS, you must run Webpack:
```bash
npm install
npx webpack --mode production
```

#### Step 3 - Start the server
In your root directory, start the server script:

```bash
node app/server/SyncDrop.server.js mode=dev https=false mongoauthenticate=false 
```

| Argument | Value | comment |
| ------- | ------- | ------- |
| mode | "prod" or "dev" | Set the level of debugging output |
| https | "true" or "false" | Set whether to run over HTTPS (requires certs in config) |
| mongo | "true" or "false" | Use MongoDB |
| mongoauthenticate | "true" or "false" | Use MongoDB's authentication |

If you deploy to **Render**, you can simply use the following Start Command:
```bash
node app/server/SyncDrop.server.js mode=production https=false
```
(Render automatically handles external HTTPS).