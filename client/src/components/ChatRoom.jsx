import React, { useContext, useRef } from 'react';
import { JoinContext } from '../utils/JoinContext';
import { useSocket } from '../utils/useSocket';

const ChatRoom = () => {
  const { userObj, roomMembers, chats } = useContext(JoinContext);
  const { disconnectServer, sendMessage } = useSocket();
  const inputMsg = useRef("");

  console.log("REFRESHED");

  const handleLogout = (e) => {
    e.preventDefault();
    disconnectServer();
  };

  const handleMessage = (e) => {
    e.preventDefault();
    const msgText = inputMsg.current.value;
    if (!msgText.trim()) {
      inputMsg.current.focus();
      return;
    }

    sendMessage(userObj.roomname, userObj.username, msgText);

    inputMsg.current.value = "";
    inputMsg.current.focus();
  };

  return (<>
    <div className="chat-container">
      <div className="chat-header joined">
        <div>{userObj.roomname.toUpperCase()}:{userObj.username.toUpperCase()}</div>
        <button onClick={handleLogout}>Logout</button>
      </div>
      <div className="users">
        <strong>Online Users:</strong> {roomMembers.join(", ")}
      </div>

      <div className="message-list">
        {chats.map((msg) => (
          <div key={msg.id}
            className={`message ${msg.auto ? "system" : msg.user === userObj.username ? "me" : ""}`}>
            <strong>{msg.user}:</strong> {msg.text}
          </div>
        ))}
      </div>

      <div className="chat-input">
        <input
          type="text"
          placeholder="Type a message..."
          ref={inputMsg}
        />
        <button onClick={handleMessage}>Send</button>
      </div>
    </div>
  </>);
};

export default ChatRoom;
