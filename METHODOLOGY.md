 Methodology & Challenges

 1. Architecture Choice

 Why WebRTC?

WebRTC was selected because it provides:

* Real-time peer-to-peer communication
* Very low latency
* Native browser media support
* Efficient video streaming capabilities

Since the assignment focuses on live streaming performance, WebRTC was the most appropriate protocol.

  

 Why Socket.IO?

WebRTC requires a signaling mechanism to exchange:

* SDP Offers
* SDP Answers
* ICE Candidates

Socket.IO was used because it provides:

* Real-time bidirectional communication
* Simple event-based architecture
* Easy integration with Node.js

  

 Why React?

React was selected because:

* Component-based architecture
* Fast UI development
* Easy state management
* Efficient rendering

  

 Backend Architecture

The backend follows a lightweight signaling-server architecture.

 Responsibilities:

* Handle socket connections
* Exchange WebRTC signaling data
* Manage peer communication events

The backend does not process video streams directly.
Video transmission happens peer-to-peer through WebRTC.

This reduces:

* Server load
* Bandwidth usage
* Streaming latency

  

 2. Engineering Process

 Step 1 — Media Capture

The application captures:

* Webcam stream using `getUserMedia()`
* Screen share using `getDisplayMedia()`

  

 Step 2 — Stream Composition

Both streams are combined visually using an HTML Canvas.

 Canvas Responsibilities:

* Render screen stream
* Render webcam overlay
* Render timestamp overlay

  

 Step 3 — Timestamp Injection

A live digital clock is rendered continuously onto the canvas using:


ctx.fillText()


This ensures the timestamp becomes part of the outgoing video stream itself.

  

 Step 4 — Stream Transmission

The canvas stream is captured using:

canvas.captureStream()


The captured stream is transmitted using WebRTC peer connections.

  

 Step 5 — Host Reception

The host dashboard:

* Receives the stream
* Attaches remote tracks to video elements
* Plays incoming live media

  

 3. Challenges Faced

 Challenge 1 — Capturing Multiple Media Sources

Capturing webcam and screen simultaneously required managing two separate media streams.

 Solution

Both streams were merged visually onto a single canvas before transmission.

  

 Challenge 2 — Embedding Timestamp into Live Stream

The timestamp needed to appear permanently inside the outgoing stream.

 Solution

The timestamp was drawn directly onto the canvas on every animation frame.

  

 Challenge 3 — WebRTC Signaling

Peer connection setup initially failed because SDP negotiation timing was inconsistent.

 Solution

Socket.IO signaling events were carefully synchronized between:

* Offer creation
* Answer generation
* ICE candidate exchange

  

 Challenge 4 — Low Latency Streaming

Traditional HTTP streaming methods introduce delays.

 Solution

WebRTC peer-to-peer streaming was implemented to minimize latency.

  

 4. Final Outcome

The final application successfully:

* Captures webcam and screen simultaneously
* Embeds a live timestamp overlay
* Streams media in real time
* Displays the stream on a separate host dashboard
* Maintains low latency communication

  

 5. Future Enhancements

Potential improvements include:

* Multi-user broadcasting
* TURN server deployment
* Authentication system
* Audio support
* Cloud deployment
* Stream recording
* Adaptive bitrate streaming
