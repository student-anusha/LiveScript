# LiveScript — Real-Time Collaborative Code Editor

LiveScript is a full-stack real-time collaborative coding platform that allows multiple users to join a shared room, write code together, and execute programs instantly from the browser. The project focuses on modern UI/UX, real-time synchronization using WebSockets, and a lightweight execution engine powered by Judge0.



## Overview

LiveScript simulates a modern online IDE experience where developers can:

* Join a shared coding room
* Collaborate in real-time
* Switch programming languages
* Execute code directly inside the editor
* View outputs instantly

This project demonstrates full-stack engineering concepts including socket communication, API integration, and production-style architecture.

---

## Features

### Real-Time Collaboration

* Live code synchronization using Socket.IO
* Multi-user room system
* Instant editor updates across sessions

![image alt](https://github.com/student-anusha/LiveScript/blob/e65158b1587c7a0003b58dfe1513a2d3ebe7485c/Screenshot%202026-02-11%20201335.png)
![image alt](https://github.com/student-anusha/LiveScript/blob/6b8daf2b9bd76b830a4e64e634b32e9f888f24e1/Screenshot%202026-02-11%20180423.png)
### Multi-Language Code Execution

* JavaScript
* Python
* C++
* Java
* Execution powered by Judge0 API

### Modern Editor Interface

* Monaco Editor (VS Code–like experience)
* Language switching sidebar
* Live output console
* Minimal dark UI

### Developer Experience

* Clean folder structure
* React frontend
* Node.js + Express backend
* TailwindCSS styling

---

## Tech Stack

### Frontend

* React
* TailwindCSS
* Monaco Editor
* Socket.IO Client
* Axios

### Backend

* Node.js
* Express
* Socket.IO
* Judge0 Execution API

---

## Project Architecture

```
LiveScript
│
├── Backend
│   ├── server.js
│   └── socket logic
│
├── frontend
│   ├── src/pages
│   │   ├── Join.jsx
│   │   └── Editor.jsx
│   └── UI Components
```

Flow:

User → React Editor → Socket.IO → Node Backend → Judge0 API → Output Console

---

## Installation & Setup

Clone the repository:

```
git clone https://github.com/YOUR-USERNAME/LiveScript-Collaborative-Editor.git
cd LiveScript-Collaborative-Editor
```

---

### Backend Setup

```
cd Backend
npm install
npm run dev
```

Server runs on:

```
http://localhost:5000
```

---

### Frontend Setup

```
cd frontend
npm install
npm start
```

Frontend runs on:

```
http://localhost:3000
```

---

## How to Use

1. Open the app in browser.
2. Enter username and room ID.
3. Share the same room ID with another user.
4. Write code collaboratively.
5. Click ▶ Run to execute and view output.

---

## Future Improvements

* User authentication
* Persistent code storage
* Presence indicators (who is typing)
* Deployment with Docker
* Private rooms
* Code history & versioning

---

## Learning Goals

This project was built to explore:

* Real-time system design
* Full-stack React + Node architecture
* Collaborative editing workflows
* API orchestration
* Modern frontend UX patterns

---

## License

This project is open-source and intended for educational and portfolio purposes.
