const express = require("express");
const path = require("path")
const app = express();

const http = require('http');

const PORT = 8000;

const server = http.createServer(app);
const {Server} = require("socket.io");
const io = new Server(server)

app.use(express.static((path.resolve("./public"))));

app.get("/", (req,res) => {
    return res.sendFile("./public/index.html");
});

io.on('connection', (socket) => {
    console.log("user connected");
  socket.on('chat message', (msg) => {
    //console.log('message: ' + msg);
    io.emit('chat message', msg);
  });
});


server.listen(PORT, console.log("Server Connected"));