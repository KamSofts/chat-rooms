import React, { useContext, useEffect } from 'react'
import { JoinContext } from '../utils/JoinContext';
import { useSocket } from '../utils/useSocket';

const ChatRoom = () => {
  const { userObj, roomMembers } = useContext(JoinContext);
  const { disconnectServer } = useSocket();

  console.log("REFRESHED");

  const handleLogout = (e) => {
    e.preventDefault();
    disconnectServer();
  }

  return (
    <div>
      <h1>Chat Room</h1>
      
      <h1>{userObj.roomname} : {userObj.username}</h1>
      <button onClick={handleLogout} >Logout</button>
      <p>{roomMembers.join(", ")}</p>
    </div>
  )
}

export default ChatRoom
