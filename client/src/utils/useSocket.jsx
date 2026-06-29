import io from "socket.io-client";
import { useContext, useRef } from "react";
import { JoinContext } from "./JoinContext";

let socket = null;
export const useSocket = () => {
    const { setUserObj, setIsJoined, setRoomMembers, setChats, chats } = useContext(JoinContext);
    const socketRef = useRef(null);

    const connectServer = (username, roomname) => {
        socket = io("http://localhost:5000");
        socketRef.current = socket;
        socket.emit("join", { username, roomname }, (error, response) => {
            if (error) {
                console.log(error);
                return;
            }
            setUserObj(response);
            setIsJoined(true);
        });

        socket.on("chats", (msg) => {
            console.log(msg);
            const temp = chats.filter(c => c.room === msg.room);
            setChats([msg, ...temp]);
            // setChats((prev) => [msg, ...prev]);
        })

        socket.on("roomMembers", (memberList) => {
            console.log(memberList);
            setRoomMembers(memberList);
        });
    };

    const sendMessage = (room, user, text) => {
        console.log(room, user, text);
        if (text.trim()) {
            socket.emit("sendMessage", { room, user, text });
        }
    };

    const disconnectServer = () => {
        setIsJoined(false);
        setUserObj(null);
        if (socket) {
            socket.on("chats");
            socket.off("roomMembers");
            socket.disconnect();
            socket = null;
        }
    }

    return {
        connectServer, disconnectServer, sendMessage
    };
};
