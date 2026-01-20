import express from 'express';
import { WebSocketServer } from 'ws';


const app = express(); // Create an Express application
const PORT = 8080; // Define the port number

//app.listen stores the server instance
// we need this server instance when we want to run http server and websocket server on same port
const server = app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

// Create a WebSocket server that shares the same HTTP server, passing the server instance
// we can definately use different ports for both but here we are using same port for both http and websocket something like 
// const wss = new WebSocketServer({ port: 9000 })

const wss = new WebSocketServer({ server });

// Handle WebSocket connections
// connection in an event emitted when a new client connects, as soon as websocket connection is established this callback is invoked
// inside callback function we have special object ws object which represents the connected client, we can also name it stream or socket
wss.on('connection', (ws) => {
    ws.on('message', (message) => {
        console.log(`Received message: ${message}`);    
        // Echo the received message back to the client
        ws.send(`Server received: ${message}`); //optional to send back the message
    });
});



//using https://echo.hoppscotch.io to test the websocket server
// Connect to the WebSocket server at ws://localhost:8080
// Send a message and observe the echoed response   
// You can open multiple tabs to simulate multiple clients
// Make sure to start the server first by running: node index.js
// In Hoppscotch, set the WebSocket URL to ws://localhost:8080 and click "Connect"
// Then, send messages and see the responses in the "Messages" tab
// Example message to send: "Hello, WebSocket!"
// You should see the server's echoed response in Hoppscotch
// This setup allows you to test the WebSocket server using Hoppscotch's WebSocket client interface