import { useEffect, useRef } from "react";
import socket from "./socket";

function App() {
  const webcamRef = useRef(null);
  const screenRef = useRef(null);
  const canvasRef = useRef(null);

  const pc = useRef(null);

  useEffect(() => {
    startStream();
  }, []);

  const startStream = async () => {
    const webcamStream =
      await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: false,
      });

    const screenStream =
      await navigator.mediaDevices.getDisplayMedia({
        video: true,
        audio: false,
      });

    webcamRef.current.srcObject = webcamStream;
    screenRef.current.srcObject = screenStream;

    const canvas = canvasRef.current;

    canvas.width = 1280;
    canvas.height = 720;

    const ctx = canvas.getContext("2d");

    const draw = () => {
      ctx.drawImage(screenRef.current, 0, 0, 1280, 720);

      ctx.drawImage(
        webcamRef.current,
        20,
        20,
        250,
        180
      );

      const time = new Date().toLocaleTimeString();

      ctx.fillStyle = "red";
      ctx.font = "30px Arial";
      ctx.fillText(time, 1050, 40);

      requestAnimationFrame(draw);
    };

    draw();

    const stream = canvas.captureStream(30);

    pc.current = new RTCPeerConnection();

    stream.getTracks().forEach((track) => {
      pc.current.addTrack(track, stream);
    });

    pc.current.onicecandidate = (event) => {
      if (event.candidate) {
        socket.emit("ice-candidate", event.candidate);
      }
    };

    socket.on("answer", async (answer) => {
      console.log("Answer received");

      await pc.current.setRemoteDescription(
        new RTCSessionDescription(answer)
      );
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

    const offer = await pc.current.createOffer();

    await pc.current.setLocalDescription(offer);

    socket.emit("offer", offer);

    console.log("Offer sent");
  };

  return (
    <div className="container">
      <h1>Client Interface</h1>

      <div className="videos">
        <video
          ref={webcamRef}
          autoPlay
          muted
          playsInline
        />

        <video
          ref={screenRef}
          autoPlay
          muted
          playsInline
        />
      </div>

      <canvas
        ref={canvasRef}
        style={{ display: "none" }}
      />
    </div>
  );
}

export default App;