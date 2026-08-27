import { io } from 'socket.io-client';
import qrcode from 'qrcode-generator';

// Determine if we are the Receiver (PC) or the Sender (Phone)
const urlParams = new URLSearchParams(window.location.search);
const token = urlParams.get('token');

const socket = io();

if (token) {
    // --- SENDER VIEW (Phone) ---
    document.getElementById('view-sender').classList.remove('hidden');

    const input = document.getElementById('input-text');
    const btnSend = document.getElementById('btn-send');
    const statusMsg = document.getElementById('send-status');

    // Join the room associated with the token
    socket.emit('join_room', token);

    btnSend.addEventListener('click', () => {
        const text = input.value.trim();
        if (text) {
            socket.emit('send_data', { token, text });
            
            // Show success message
            statusMsg.classList.remove('hidden');
            setTimeout(() => {
                statusMsg.classList.add('hidden');
            }, 3000);
            
            input.value = ''; // clear input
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
    const btnCopy = document.getElementById('btn-copy');
    const btnClear = document.getElementById('btn-clear');

    socket.on('receive_data', (text) => {
        receivedText.textContent = text;
        dataDisplay.classList.remove('hidden');
    });

    btnCopy.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(receivedText.textContent);
            const originalText = btnCopy.textContent;
            btnCopy.textContent = "Copied!";
            setTimeout(() => { btnCopy.textContent = originalText; }, 2000);
        } catch (err) {
            console.error('Failed to copy', err);
        }
    });

    btnClear.addEventListener('click', () => {
        receivedText.textContent = '';
        dataDisplay.classList.add('hidden');
    });
}
