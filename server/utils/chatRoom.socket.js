const { getIO } = require("./socket");
const { addUser, getRoomMembers, removeUser } = require("./users");

let chat_id = 1;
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
            io.to(userObj.roomname).emit("roomMembers",
                getRoomMembers(userObj.roomname)
            );
            io.to(userObj.roomname).emit("chats",
                {
                    id: chat_id,
                    auto: true,
                    room: userObj.roomname,
                    user: "System",
                    text: `${userObj.username} joined`
                }
            );
            chat_id++;
        });

        socket.on("sendMessage", ({ room, user, text }) => {
            io.to(room).emit("chats", { id: chat_id, room, user, text });
            chat_id++;
        });

        socket.on("disconnect", () => {
            const userObj = removeUser(socket.id);
            if (userObj) {
                console.log(userObj, "LEFT");
                io.to(userObj.roomname).emit("roomMembers",
                    getRoomMembers(userObj.roomname)
                );
                io.to(userObj.roomname).emit("chats",
                    {
                        id: chat_id,
                        auto: true,
                        room: userObj.roomname,
                        user: "System",
                        text: `${userObj.username} left`
                    }
                );
                chat_id++;
            }
        });
    });
}

module.exports = { chatRoom };

