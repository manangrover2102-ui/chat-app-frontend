import React, { useState } from "react";
import socket from "./socket";
import Join from "./components/Join";
import Chat from "./components/chat";
import Sidebar from "./components/Sidebar";
import "./style.css";

function App() {
  const [joined, setJoined] = useState(false);
  const [username, setUsername] = useState("");
  const [room, setRoom] = useState("");

  const handleJoin = (user, roomName) => {
    setUsername(user);
    setRoom(roomName);
    // ensure socket is connected before emitting
    if (!socket.connected) {
      try {
        socket.connect();
      } catch (e) {
        console.warn("socket connect failed:", e);
      }
    }
    socket.emit("joinRoom", { username: user, room: roomName });
    setJoined(true);
  };
  
  const handleRoomChange = (newRoom) => {
    setRoom(newRoom);
  };

  const handleLogout = () => {
    // Clean disconnect and clear state without reloading
    try {
      socket.disconnect();
    } catch (e) {
      console.warn("socket disconnect failed:", e);
    }

    setJoined(false);
    setUsername("");
    setRoom("");
  };

  return (
    <div className="app">
      {!joined ? (
        <Join onJoin={handleJoin} />
      ) : (
        <div className="app-wrapper">
          <Sidebar username={username} currentRoom={room} onRoomChange={handleRoomChange} />
          <div style={{flex:1,display:"flex",flexDirection:"column"}}>
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"10px 12px",background:"#f6f6f6",borderBottom:"1px solid #e6e6e6"}}>
              <div style={{fontSize:14}}>Signed in as <strong>{username}</strong></div>
              <button onClick={handleLogout} style={{background:'#25d366',border:'none',color:'#fff',padding:'6px 10px',borderRadius:6,cursor:'pointer'}}>Logout</button>
            </div>
            <Chat username={username} room={room} />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
