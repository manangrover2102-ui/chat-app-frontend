import React, { useEffect, useState } from "react";
import socket from "../socket";

const OnlineUsers = ({ room }) => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const handleOnlineUsers = (users) => {
      console.log("Online users in room:", users);
      setUsers(users);
    };

    socket.on("onlineUsers", handleOnlineUsers);
    
    return () => {
      socket.off("onlineUsers", handleOnlineUsers);
    };
  }, [room]);

  return (
    <div>
      <h4>Online</h4>
      {users.map((u, i) => (
        <p key={i}>{u}</p>
      ))}
    </div>
  );
};

export default OnlineUsers;
