import React, { useEffect, useState } from "react";
import socket from "../socket";

const Sidebar = ({ username, currentRoom, onRoomChange }) => {
  const [rooms, setRooms] = useState(() => {
    try {
      const raw = localStorage.getItem("chat_rooms");
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  });
  const [newRoom, setNewRoom] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem("chat_rooms", JSON.stringify(rooms));
    } catch (e) {}
  }, [rooms]);

  // Add or join a room
  const addRoom = () => {
    if (!newRoom.trim()) return;
    const roomName = newRoom.trim();
    if (!rooms.includes(roomName)) setRooms((r) => [roomName, ...r]);
    setNewRoom("");
    socket.emit("joinRoom", { username, room: roomName });
    onRoomChange(roomName);
  };

  const switchRoom = (room) => {
    socket.emit("joinRoom", { username, room });
    onRoomChange(room);
  };

  return (
    <aside className="sidebar-container">
      <div className="sidebar-header">
        <div className="brand">
          <div className="brand-avatar">{username ? username[0].toUpperCase() : "U"}</div>
          <div>
            <h2>Chats</h2>
            <div className="username">@{username}</div>
          </div>
        </div>
      </div>

      <div className="add-room">
        <input
          type="text"
          placeholder="Create or join room"
          value={newRoom}
          onChange={(e) => setNewRoom(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addRoom()}
        />
        <button onClick={addRoom}>+</button>
      </div>

      <div className="rooms-list">
        {rooms.length === 0 ? (
          <div className="no-rooms">No rooms yet — add one above</div>
        ) : (
          rooms.map((r) => (
            <div
              key={r}
              className={`room-item ${r === currentRoom ? "active" : ""}`}
              onClick={() => switchRoom(r)}
            >
              <div className="room-avatar">{r[0].toUpperCase()}</div>
              <div className="room-meta">
                <div className="room-name">{r}</div>
                <div className="room-sub">Tap to open</div>
              </div>
            </div>
          ))
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
