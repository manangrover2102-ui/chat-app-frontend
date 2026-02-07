import React, { useRef, useState } from "react";
import socket from "../socket";

const MessageInput = ({ username, room, addLocalMessage }) => {
  const [text, setText] = useState("");
  const lastTypingEmit = useRef(0);
  const TYPING_THROTTLE_MS = 900; // emit at most once per ~900ms

  const sendTyping = () => {
    const now = Date.now();
    if (now - lastTypingEmit.current > TYPING_THROTTLE_MS) {
      lastTypingEmit.current = now;
      socket.emit("typing", { room, username });
    }
  };

  const sendMessage = () => {
    if (!text.trim()) return;

    // ✅ 1. SHOW MESSAGE IMMEDIATELY
    addLocalMessage(text);

    // ✅ 2. SEND TO SERVER
    socket.emit("chatMessage", {
      room,
      sender: username,
      text,
    });

    setText("");
  };

  return (
    <div className="input-box">
      <input
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          sendTyping();
        }}
        placeholder="Type a message"
        onKeyDown={(e) => e.key === "Enter" && sendMessage()}
      />
      <button onClick={sendMessage}>Send</button>
    </div>
  );
};

export default MessageInput;


