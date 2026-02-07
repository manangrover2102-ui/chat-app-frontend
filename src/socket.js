import { io } from "socket.io-client";

const socket = io("https://chat-app-backend-ppf3.onrender.com", {
  transports: ["websocket"],
});

export default socket;
