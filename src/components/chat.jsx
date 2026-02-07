import React, { useEffect, useRef, useState } from "react";
import socket from "../socket";
import MessageInput from "./MessageInput";

const Chat = ({ username, room }) => {
  const [messages, setMessages] = useState([]);
  const [typingUser, setTypingUser] = useState("");

  useEffect(() => {
    // 🔥 RECEIVE FULL HISTORY (REPLACE STATE)
    const handleChatHistory = (msgs) => {
      console.log("Received chat history:", msgs.length);
      setMessages(msgs);
    };

    // 🔥 RECEIVE NEW MESSAGES (APPEND)
    const handleChatMessage = (msg) => {
      console.log("Received new message:", msg);
      setMessages((prev) => {
        // Remove optimistic message if this is a real one
        if (msg._id) {
          prev = prev.filter((m) => !(m._optimistic && m.sender === msg.sender && m.text === msg.text));
        }
        return [...prev, msg];
      });
    };

    const typingTimeoutRef = { current: null };
    const handleTyping = (user) => {
      // reset previous timeout so indicator doesn't flicker
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
      setTypingUser(user);
      typingTimeoutRef.current = setTimeout(() => {
        setTypingUser("");
        typingTimeoutRef.current = null;
      }, 1200); // hide after 1.2s of inactivity
    };

    socket.on("chatHistory", handleChatHistory);
    socket.on("chatMessage", handleChatMessage);
    socket.on("typing", handleTyping);

    return () => {
      socket.off("chatHistory", handleChatHistory);
      socket.off("chatMessage", handleChatMessage);
      socket.off("typing", handleTyping);
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
        typingTimeoutRef.current = null;
      }
    };
  }, [username, room]); // ✅ INCLUDE BOTH DEPENDENCIES

  // 🔥 OPTIMISTIC MESSAGE (ONLY FOR SENDER)
  const addLocalMessage = (text) => {
    setMessages((prev) => [
      ...prev,
      {
        sender: username,
        text,
        _optimistic: true,
      },
    ]);
  };

  // 🔥 FORMAT TIMESTAMP
  const formatTime = (timestamp) => {
    if (!timestamp) return "";
    const date = new Date(timestamp);
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    return `${hours}:${minutes}`;
  };

  return (
    <div className="chat-container">
      <div className="chat-area">
        <div className="messages">
          {messages.map((m, i) => (
            <div
              key={i}
              className={`message ${m.sender === username ? "own" : ""}`}
            >
              <strong>{m.sender}</strong>
              <p>{m.text}</p>
              {m.createdAt && (
                <span className="timestamp">{formatTime(m.createdAt)}</span>
              )}
            </div>
          ))}
        </div>

        {typingUser && (
          <div className="typing">{typingUser} is typing...</div>
        )}

        <MessageInput
          username={username}
          room={room}
          addLocalMessage={addLocalMessage}
        />
      </div>
    </div>
  );
};

export default Chat;

