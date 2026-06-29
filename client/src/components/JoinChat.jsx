import { useRef } from "react";
import { useSocket } from "../utils/useSocket";


const JoinChat = () => {
  const refUserName = useRef(null);
  const refRoomName = useRef(null);

  const { connectServer } = useSocket();


  const handleJoin = (e) => {
    e.preventDefault();
    const username = refUserName.current.value;
    const roomname = refRoomName.current.value;

    if (!username.trim()) {
      refUserName.current.focus();
      return;
    }
    if (!roomname.trim()) {
      refRoomName.current.focus();
      return;
    }

    connectServer(username, roomname);
  }

  return (
    <form onSubmit={handleJoin}>
      <div className="chat-container">
        <div className="chat-header">
          <h1>Join Chat</h1>
          <div className="username-input">
            <label htmlFor="username">User Name : </label>
            <input type="text" name="username" ref={refUserName} />
          </div>
          <div className="username-input">
            <label htmlFor="roomname">Room Name : </label>
            <input type="text" name="roomname" ref={refRoomName} />
          </div>
          <div className="username-input">
            <button type="submit">Join</button>
          </div>
        </div>
      </div>
    </form>
  );
};

export default JoinChat;
