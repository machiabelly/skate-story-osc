# OSC Sender Web App

A lightweight web application for sending OSC (Open Sound Control) messages from your browser or iPad.

## Features

- 5 editable text fields with corresponding send buttons
- Configurable OSC destination address and port
- Works on desktop browsers and iPad
- Clean, mobile-friendly interface

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the server:
   ```bash
   npm start
   ```

3. Open in browser:
   - On the same computer: `http://localhost:8080`
   - From iPad (on same network): `http://<your-computer-ip>:8080`

## Usage

1. Configure the connection:
   - **Server**: WebSocket server address (auto-configured for network access)
   - **OSC Address**: The IP address where OSC messages should be sent (default: 127.0.0.1)
   - **OSC Port**: The port number for OSC messages (default: 9000)

2. Click "Connect & Apply" to establish the connection

3. Enter OSC addresses in the text fields (e.g., `/button1`, `/play`, `/stop`)

4. Click the corresponding "Send" button to send the OSC message

## Notes

- The text fields contain the OSC address paths (e.g., `/button1`)
- Messages are sent with no arguments by default
- You can update the OSC port and address at any time by clicking "Connect & Apply"
- The app requires Node.js to be running on the host computer to bridge WebSocket to UDP/OSC

## Finding Your Computer's IP Address

### Windows
```bash
ipconfig
```
Look for "IPv4 Address" under your network adapter

### Mac/Linux
```bash
ifconfig
```
or
```bash
hostname -I
```
