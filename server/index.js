require("dotenv").config();;
const express = require("express");
const http = require("http");
const { initSocket } = require("./utils/socket");
const { chatRoom } = require("./utils/chatRoom.socket");

const app = express();
const server = http.createServer(app);
const io = initSocket(server);

app.get("/", (req, res) => {
    res.status(200).json("API is working");
});

chatRoom();

const PORT = process.env.PORT;
server.listen(PORT, () => console.log("Server running on", PORT));
