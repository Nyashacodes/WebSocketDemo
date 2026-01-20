# WebSocket Echo Server

A simple real-time WebSocket server built with **Express.js** and **ws** (Node.js WebSocket library) that echoes messages back to connected clients.

## 📋 Overview

This project demonstrates a basic WebSocket server implementation that:
- Runs an Express HTTP server on port 8080
- Shares the same port with a WebSocket server (no separate port needed)
- Accepts client connections and echoes messages back in real-time
- Allows multiple simultaneous client connections

## 🚀 Quick Start

### Prerequisites
- **Node.js** (v16 or higher)
- **npm** (comes with Node.js)

### Installation

```bash
cd server
npm install
```

This installs the required dependencies:
- **express**: ^5.2.1 - Web framework
- **ws**: ^8.19.0 - WebSocket server library

### Running the Server

```bash
node index.js
```

You should see:
```
Server is running on http://localhost:8080
```

## 🧪 Testing the Server

### Using Hoppscotch (Recommended)

1. Visit [Hoppscotch WebSocket Testing](https://echo.hoppscotch.io)
2. Set the WebSocket URL to `ws://localhost:8080`
3. Click **"Connect"**
4. In the message input field, type any message (e.g., "Hello, WebSocket!")
5. Send the message and observe the echoed response from the server

### Testing Multiple Clients

- Open multiple tabs/windows in your browser
- Connect each tab to `ws://localhost:8080`
- Send messages from different tabs to simulate multiple clients
- Each client will receive echoed responses independently

## 📁 Project Structure

```
WebSocket/
├── READme.md                 # This file
├── client/                   # Client-side files (currently empty - ready for implementation)
└── server/                   # Server-side implementation
    ├── index.js              # Main WebSocket server code
    ├── package.json          # Project metadata and dependencies
    ├── package-lock.json     # Locked dependency versions
    └── node_modules/         # Installed dependencies
```

## 🔧 How It Works

### Server Architecture

The server uses a shared port approach:
```javascript
const app = express();
const server = app.listen(PORT); // HTTP server
const wss = new WebSocketServer({ server }); // WebSocket server on same port
```

This allows both HTTP and WebSocket connections on the same port (8080), which is efficient and simplifies deployment.

### Connection Handling

1. **New Connection**: When a client connects via WebSocket, the `connection` event fires
2. **Message Received**: The server listens for incoming messages with the `message` event
3. **Echo Response**: The server sends back `"Server received: [message]"` to the client

## 📝 Key Features

✅ Real-time bidirectional communication  
✅ Multiple simultaneous client connections  
✅ Simple echo functionality for easy testing  
✅ Shared HTTP/WebSocket port for efficiency  
✅ Console logging for debugging  

## 🚧 Future Enhancements

- [ ] Add client-side JavaScript implementation
- [ ] Implement room/channel-based messaging
- [ ] Add authentication/authorization
- [ ] Create a simple HTML/CSS client UI
- [ ] Add database integration for message persistence
- [ ] Implement error handling and reconnection logic

## 📖 Resources

- [ws Documentation](https://github.com/websockets/ws)
- [Express.js Guide](https://expressjs.com/)
- [WebSocket Protocol (MDN)](https://developer.mozilla.org/en-US/docs/Web/API/WebSocket)
- [Hoppscotch API Testing](https://hoppscotch.io/)

## 📄 License

ISC

## ⚙️ Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| express | ^5.2.1 | Web framework and HTTP server |
| ws | ^8.19.0 | WebSocket server library |

---

**Note**: Make sure to start the server before attempting to connect clients. The server must be running on `ws://localhost:8080` for connections to succeed.