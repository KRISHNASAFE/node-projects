const express = require('express');
const { Socket } = require('socket.io');
const app = express();
const http = require('http').Server(app);
const io = require('socket.io')(http);

app.use(express.static(__dirname + '/public'));

io.on('connection', (socket) => {
  console.log("A user is connected");

  socket.on('disconnect', () => {
    console.log("A user is disconnected");
  });

  socket.on('message', (message) => {
    console.log("Received message", message);
    io.emit('message', message);
  });
});

http.listen(3001, () => {
  console.log("Server started on http://localhost:3001");
});



/*
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Serve static files from the "public" directory
app.use(express.static('public'));


io = socket.io(server, {
  cors: {
    origin: "http://localhost:3000",  // Allow only trusted origins
    methods: ["GET", "POST"],
    allowedHeaders: ["my-custom-header"],
    credentials: true
  }
});


// Handle incoming socket connections
io.on('connection', (socket) => {
    console.log("A user connected");

    socket.on('chat message', (msg) => {
        io.emit('chat message', msg); // Broadcast the message to all users
    });

    socket.on('disconnect', () => {
        console.log("User disconnected");
    });
});

// Start the server
server.listen(3000, () => {
    console.log("Server is running on http://localhost:3000");
});
*/

