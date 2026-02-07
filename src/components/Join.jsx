import React, { useState } from "react";

const Join = ({ onJoin }) => {
  const [username, setUsername] = useState("");
  const [room, setRoom] = useState("");

  const handleJoin = () => {
    if (!username.trim() || !room.trim()) {
      alert("Please enter username and room");
      return;
    }
    onJoin(username, room);
  };

  return (
    <div className="join-wrapper">
      <div className="join-card">
        <h2>Chat App</h2>
        <p>Enter details to start chatting</p>

        <input
          type="text"
          placeholder="Your name"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="text"
          placeholder="Room name"
          value={room}
          onChange={(e) => setRoom(e.target.value)}
        />

        <button onClick={handleJoin}>Enter Chat</button>
      </div>
    </div>
  );
};

export default Join;

