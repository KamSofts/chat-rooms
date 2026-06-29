import { createContext, useState } from "react";

export const JoinContext = createContext(null);

export const JoinProvider = ({ children }) => {
    const [userObj, setUserObj] = useState(null);
    const [isJoined, setIsJoined] = useState(false);
    const [roomMembers, setRoomMembers] = useState([]);

    return (
        <JoinContext.Provider value={{ userObj, setUserObj, isJoined, setIsJoined, roomMembers, setRoomMembers }}>
            {children}
        </JoinContext.Provider>
    );
};
