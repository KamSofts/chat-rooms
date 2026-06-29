import React, { useContext } from 'react'
import { JoinContext } from './utils/JoinContext'
import ChatRoom from './components/ChatRoom';
import JoinChat from './components/JoinChat';

const App = () => {
  const { isJoined, setIsJoined } = useContext(JoinContext);

  return (
    isJoined ? <ChatRoom /> : <JoinChat />
  )
}

export default App
