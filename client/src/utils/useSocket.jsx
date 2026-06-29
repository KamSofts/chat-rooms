import io from "socket.io-client";
import { useContext, useRef } from "react";
import { JoinContext } from "./JoinContext";

let socket = null;
export const useSocket = () => {
    const { setUserObj, setIsJoined, setRoomMembers } = useContext(JoinContext);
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

        socket.on("roomMembers", (memberList) => {
            console.log(memberList);
            setRoomMembers(memberList);
        });
    };

    const disconnectServer = () => {
        setIsJoined(false);
        setUserObj(null);
        if (socket) {
            socket.off("roomMembers");
            socket.disconnect();
            socket = null;
        }
    }

    return {
        connectServer, disconnectServer
    };
};
