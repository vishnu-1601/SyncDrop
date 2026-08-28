import { io } from 'socket.io-client';
import qrcode from 'qrcode-generator';

// SVGs for eye toggle
const EYE_SVG = `
<svg class="eye-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
    <circle cx="12" cy="12" r="3"></circle>
</svg>`;

const EYE_SLASH_SVG = `
<svg class="eye-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
    <line x1="1" y1="1" x2="23" y2="23"></line>
</svg>`;

// Determine if we are the Receiver (PC) or the Sender (Phone)
const urlParams = new URLSearchParams(window.location.search);
const token = urlParams.get('token');

const socket = io();

if (token) {
    // --- SENDER VIEW (Phone) ---
    const viewSender = document.getElementById('view-sender');
    viewSender.classList.remove('hidden');

    const tabText = document.getElementById('tab-text');
    const tabPassword = document.getElementById('tab-password');
    const textModeContainer = document.getElementById('text-mode-container');
    const passwordModeContainer = document.getElementById('password-mode-container');
    const inputText = document.getElementById('input-text');
    const inputPassword = document.getElementById('input-password');
    const btnToggleEye = document.getElementById('btn-toggle-eye');
    const btnSend = document.getElementById('btn-send');
    const statusMsg = document.getElementById('send-status');

    let activeMode = 'text'; // 'text' | 'password'

    // Mode tab switching
    tabText.addEventListener('click', () => {
        activeMode = 'text';
        tabText.classList.add('active');
        tabPassword.classList.remove('active');
        textModeContainer.classList.remove('hidden');
        passwordModeContainer.classList.add('hidden');
        inputText.focus();
    });

    tabPassword.addEventListener('click', () => {
        activeMode = 'password';
        tabPassword.classList.add('active');
        tabText.classList.remove('active');
        passwordModeContainer.classList.remove('hidden');
        textModeContainer.classList.add('hidden');
        inputPassword.focus();
    });

    // Eye toggle for password visibility
    btnToggleEye.addEventListener('click', () => {
        const isPassword = inputPassword.type === 'password';
        if (isPassword) {
            inputPassword.type = 'text';
            btnToggleEye.innerHTML = EYE_SLASH_SVG;
            btnToggleEye.setAttribute('title', 'Hide Password');
            btnToggleEye.setAttribute('aria-label', 'Hide Password');
        } else {
            inputPassword.type = 'password';
            btnToggleEye.innerHTML = EYE_SVG;
            btnToggleEye.setAttribute('title', 'Show Password');
            btnToggleEye.setAttribute('aria-label', 'Show Password');
        }
    });

    // Join the room associated with the token
    socket.emit('join_room', token);

    // Send data handler
    btnSend.addEventListener('click', () => {
        const value = activeMode === 'password' ? inputPassword.value.trim() : inputText.value.trim();

        if (value) {
            socket.emit('send_data', {
                token,
                type: activeMode,
                text: value
            });

            // Show success status
            statusMsg.classList.remove('hidden');
            setTimeout(() => {
                statusMsg.classList.add('hidden');
            }, 3000);

            // Clear input
            if (activeMode === 'password') {
                inputPassword.value = '';
                // Reset to masked state
                inputPassword.type = 'password';
                btnToggleEye.innerHTML = EYE_SVG;
                btnToggleEye.setAttribute('title', 'Show Password');
            } else {
                inputText.value = '';
            }
        }
    });

} else {
    // --- RECEIVER VIEW (PC) ---
    document.getElementById('view-receiver').classList.remove('hidden');

    // Function to initialize receiver with correct IP for QR code
    async function initReceiver() {
        // Generate a unique token for this session
        const myToken = crypto.randomUUID();

        // Join our own room
        socket.emit('join_room', myToken);

        // Figure out the correct URL for the QR code
        let host = window.location.host;

        // If we are testing locally on localhost, we need the network IP so the phone can reach the PC
        if (host.includes('localhost')) {
            try {
                const res = await fetch('/api/ip');
                const data = await res.json();
                host = `${data.ip}:${window.location.port}`;
            } catch (e) {
                console.error("Could not fetch local IP", e);
            }
        }

        const connectUrl = `${window.location.protocol}//${host}/?token=${myToken}`;

        // Create QR Code
        const qr = qrcode(0, 'M');
        qr.addData(connectUrl);
        qr.make();
        document.getElementById('qr-container').innerHTML = qr.createImgTag(5, 10); // cell size, margin
    }

    initReceiver();

    // Handle incoming data
    const dataDisplay = document.getElementById('data-display');
    const receivedText = document.getElementById('received-text');
    const dataTypeBadge = document.getElementById('data-type-badge');
    const dataInstruction = document.getElementById('data-instruction');
    const btnCopy = document.getElementById('btn-copy');
    const btnClear = document.getElementById('btn-clear');

    let currentReceivedRaw = '';

    socket.on('receive_data', (payload) => {
        const isObj = typeof payload === 'object' && payload !== null;
        const text = isObj ? (payload.text || '') : payload;
        const type = isObj ? (payload.type || 'text') : 'text';

        currentReceivedRaw = text;

        if (type === 'password') {
            // Mask password characters with bullet dots
            receivedText.textContent = '•'.repeat(Math.max(text.length, 8));
            receivedText.classList.add('masked-password');

            if (dataTypeBadge) {
                dataTypeBadge.textContent = 'Password';
                dataTypeBadge.classList.remove('hidden');
            }
            if (dataInstruction) {
                dataInstruction.textContent = 'Password received (hidden):';
            }
        } else {
            // Plain text
            receivedText.textContent = text;
            receivedText.classList.remove('masked-password');

            if (dataTypeBadge) {
                dataTypeBadge.textContent = 'Text';
                dataTypeBadge.classList.remove('hidden');
            }
            if (dataInstruction) {
                dataInstruction.textContent = 'Text received:';
            }
        }

        dataDisplay.classList.remove('hidden');
    });

    btnCopy.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(currentReceivedRaw);
            const originalText = btnCopy.textContent;
            btnCopy.textContent = "Copied!";
            setTimeout(() => { btnCopy.textContent = originalText; }, 2000);
        } catch (err) {
            console.error('Failed to copy', err);
        }
    });

    btnClear.addEventListener('click', () => {
        currentReceivedRaw = '';
        receivedText.textContent = '';
        receivedText.classList.remove('masked-password');
        dataDisplay.classList.add('hidden');
    });
}
