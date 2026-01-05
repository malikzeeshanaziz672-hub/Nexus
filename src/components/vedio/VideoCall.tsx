import React, { useRef, useState } from "react";

export const VideoCall: React.FC = () => {
  const localVideoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);

  const [callStarted, setCallStarted] = useState(false);
  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(true);

  const startCall = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: camOn,
        audio: micOn,
      });

      if (localVideoRef.current) {
        localVideoRef.current.srcObject = stream;
      }

      // For mockup: just show your own video in remote too
      if (remoteVideoRef.current) {
        remoteVideoRef.current.srcObject = stream;
      }

      setCallStarted(true);
    } catch (err) {
      console.error("Error accessing camera/microphone:", err);
    }
  };

  const endCall = () => {
    // Stop all tracks
    const stream = localVideoRef.current?.srcObject as MediaStream;
    stream?.getTracks().forEach((track) => track.stop());

    if (localVideoRef.current) localVideoRef.current.srcObject = null;
    if (remoteVideoRef.current) remoteVideoRef.current.srcObject = null;

    setCallStarted(false);
  };

  return (
    <div className="p-6 space-y-4 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold">Video Call</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Local Video */}
        <video
          ref={localVideoRef}
          autoPlay
          muted
          className="w-full h-64 bg-black rounded"
        ></video>

        {/* Remote Video */}
        <video
          ref={remoteVideoRef}
          autoPlay
          className="w-full h-64 bg-black rounded"
        ></video>
      </div>

      <div className="flex space-x-4 mt-4">
        {!callStarted ? (
          <button
            onClick={startCall}
            className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
          >
            Start Call
          </button>
        ) : (
          <button
            onClick={endCall}
            className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
          >
            End Call
          </button>
        )}

        {/* Audio toggle */}
        <button
          onClick={() => setMicOn((prev) => !prev)}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          {micOn ? "Mute" : "Unmute"}
        </button>

        {/* Video toggle */}
        <button
          onClick={() => setCamOn((prev) => !prev)}
          className="px-4 py-2 bg-yellow-600 text-white rounded hover:bg-yellow-700"
        >
          {camOn ? "Turn Off Camera" : "Turn On Camera"}
        </button>
      </div>
    </div>
  );
};
