📖 Overview

This is a real-time chat application that allows users to join chat rooms, send and receive messages instantly, view online users, and load chat history.
The application is built with a full-stack architecture and uses Socket.io for real-time communication.

The project focuses on correct real-time behavior, scalability, and clean separation of frontend and backend.

🧰 Tech Stack
Frontend

React.js

Socket.io Client

CSS

Backend

Node.js

Express.js

Socket.io

MongoDB (Mongoose)

Deployment

Frontend: Netlify

Backend: Render

Database: MongoDB Atlas

✨ Features

Join chat rooms using username

Real-time messaging with Socket.io

Multiple users in the same room

Chat history persistence (MongoDB)

Online users list per room

Typing indicator

Message timestamps

Responsive, WhatsApp-inspired UI

🔄 Socket Events
Event	Description
joinRoom	Join a specific chat room
chatMessage	Send & receive messages
chatHistory	Load previous messages
typing	Show typing indicator
onlineUsers	Update online users list
🗂️ Project Structure
Backend
backend/
├── models/
├── socket/
├── server.js
└── package.json

Frontend
frontend/
├── src/
│   ├── components/
│   ├── socket.js
│   ├── App.js
│   └── style.css
└── package.json

▶️ Running Locally
Backend
cd backend
npm install
node server.js

Frontend
cd frontend
npm install
npm start

📱 Mobile App (Optional)

A React Native mobile client was explored using the same backend and socket events.
Due to system constraints, the focus was kept on delivering a stable, fully deployed web application.
The backend is platform-agnostic and ready to support mobile clients.

🚀 Future Improvements

User authentication

Private 1-to-1 chats

File sharing

Push notifications

Full mobile app deployment

👤 Author

Manan Grover

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
