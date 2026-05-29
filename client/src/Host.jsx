import { useEffect, useRef } from "react";
import socket from "./socket";

function Host() {
  const remoteVideo = useRef(null);
  const pc = useRef(null);

  useEffect(() => {
    pc.current = new RTCPeerConnection();

    pc.current.ontrack = (event) => {
      remoteVideo.current.srcObject = event.streams[0];
    };

    pc.current.onicecandidate = (event) => {
      if (event.candidate) {
        socket.emit("ice-candidate", event.candidate);
      }
    };

    socket.on("offer", async (offer) => {
      console.log("Offer received");

      await pc.current.setRemoteDescription(
        new RTCSessionDescription(offer)
      );

      const answer = await pc.current.createAnswer();

      await pc.current.setLocalDescription(answer);

      socket.emit("answer", answer);
    });

    socket.on("ice-candidate", async (candidate) => {
      try {
        await pc.current.addIceCandidate(
          new RTCIceCandidate(candidate)
        );
      } catch (err) {
        console.log(err);
      }
    });
  }, []);

  return (
    <div className="container">
      <h1>Host Dashboard</h1>

      <video
        ref={remoteVideo}
        autoPlay
        playsInline
        controls
        style={{ width: "100%" }}
      />
    </div>
  );
}

export default Host;