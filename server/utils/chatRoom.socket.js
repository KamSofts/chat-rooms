const { getIO } = require("./socket");
const { addUser, getRoomMembers, removeUser } = require("./users");

const chatRoom = () => {
    const io = getIO();

    io.on("connect", (socket) => {
        socket.on("join", ({ username, roomname }, cb) => {
            const { error, userObj } = addUser({ id: socket.id, username, roomname });
            if (error) {
                cb(error);
                return;
            }
            cb(null, userObj);
            console.log(userObj, "JOINED");
            socket.join(userObj.roomname);
            io.to(userObj.roomname).emit("roomMembers", getRoomMembers(userObj.roomname));
        });

        socket.on("disconnect", () => {
            const userObj = removeUser(socket.id);
            if(userObj){
                console.log(userObj, "LEFT");
                io.to(userObj.roomname).emit("roomMembers", getRoomMembers(userObj.roomname));
            }
        });
    });
}

module.exports = { chatRoom };

