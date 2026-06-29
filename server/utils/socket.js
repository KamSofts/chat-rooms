let io;

const initSocket = (server) => {
    const { Server } = require("socket.io");

    io = new Server(server, {
        cors: {
            origin: "http://localhost:5173"
        }
    });

    return io;
};

const getIO = () => {
    if (!io) {
        return new Error("socket.io not initialized...!");
    }
    return io;
};

module.exports = { initSocket, getIO };