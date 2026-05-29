Dual-Stream Live Video Application

Overview

This project is a real-time dual-stream video application built using WebRTC, React, Node.js, and Socket.IO.

The application captures:

Webcam Stream
Screen Share Stream

Both streams are merged together and transmitted in real-time to a separate Host Dashboard with minimal latency.

A live digital timestamp overlay is embedded into the outgoing stream before transmission.


Tech Stack

Frontend

 React
 Vite
 WebRTC API

Backend

Node.js
Express.js
Socket.IO


Features

Real-time live streaming
Simultaneous webcam and screen capture
Host dashboard receiver
Low latency communication
Timestamp overlay (HH:MM:SS)
Peer-to-peer WebRTC streaming
Socket.IO signaling server


Project Structure

dual-stream-app/
│
├── server/
│   ├── server.js
│   └── package.json
│
├── client/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── Host.jsx
│   │   ├── socket.js
│   │   ├── App.css
│   │   └── main.jsx
│   │
│   └── package.json
│
├── README.md
└── METHODOLOGY.md

Installation & Setup

Clone Repository


Backend Setup

cd server
npm install
node server.js

Backend runs on:


http://localhost:5000

Frontend Setup

Open another terminal:

cd client
npm install
npm run dev

Frontend runs on:

http://localhost:5173


Routes

Client Interface

http://localhost:5173

Captures:

Webcam
Screen Share

Streams data to host dashboard.


Host Dashboard

http://localhost:5173/host

Receives and displays live video stream.


How It Works

1. Client captures webcam and screen simultaneously.
2. Both streams are rendered onto an HTML Canvas.
3. A live timestamp overlay is added to the canvas.
4. Canvas stream is captured using `captureStream()`.
5. WebRTC transmits the stream.
6. Socket.IO exchanges signaling messages:

   * SDP Offers
   * SDP Answers
   * ICE Candidates
7. Host dashboard receives and plays the stream in real time.



Demo

Open:

Client route in one browser window
Host route in another browser window

Allow:

Camera access
Screen sharing permissions

The host dashboard will display:

Screen stream
 Webcam overlay
Live timestamp



Future Improvements

* Multiple client support
* Authentication
* Stream recording
* Audio streaming
* TURN server integration
* Deployment to cloud infrastructure
