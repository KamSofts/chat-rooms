let users = [];

const addUser = ({ id, username, roomname }) => {
    username = username.trim().toLowerCase();
    roomname = roomname.trim().toLowerCase();

    if (!username || !roomname) return { error: "User name and room name required" };
    if (users.length) {
        const isExists = users.some(u => u.username === username && u.roomname === roomname);
        if (isExists) return { error: "User name and room name already exists" };
    }

    const userObj = { id, username, roomname };
    users.push(userObj);
    return { userObj };
};

const getRoomMembers = (roomname) => {
    const memberObjects = users.filter(u => u.roomname === roomname);
    return memberObjects.map(u => u.username);
};

const removeUser = (id) => {
    const userObj = users.find(u => u.id === id);
    users = users.filter(u => u.id !== id);
    return userObj;
};

module.exports = { addUser, getRoomMembers, removeUser };