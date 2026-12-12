
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { v4 as uuidv4 } from "uuid";
import { toast } from "react-hot-toast";
import "../styles/utilities.css";

const Collaborate = () => {
  const [userName, setUserName] = useState("");
  const [roomId, setRoomId] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (!localStorage.getItem("userId")) {
      toast.error("Please login to use this feature");
      navigate("/login");
    }
  }, [navigate]);

  const handleGenerateRoom = () => {
    setRoomId(uuidv4());
    toast.success("Room ID generated successfully", {
      id: "room-generated",
      duration: 3000,
    });
  };

  const handleJoinRoom = () => {
    if (!userName.trim() || !roomId.trim()) {
      toast.error("Please enter a room ID and your name", {
        id: "room-error",
        duration: 3000,
      });
      return;
    }

    toast.success("Room Joined Successfully", {
      id: "room-joining",
      duration: 3000,
    });

    navigate(`/collaborate_2/${roomId.trim()}`, {
      state: { userName: userName.trim() },
    });
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-800 text-white">
      <Navbar />

      <main className="relative flex-1 flex items-center justify-center mt-8 px-4 pt-10 pb-8 overflow-hidden">

        {/* Background effects */}
        <div className="absolute top-10 left-10 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-64 h-64 bg-green-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative w-full max-w-xl mx-auto">

          {/* Heading */}
          <div className="text-center mb-7">
            <span className="inline-flex items-center gap-2 text-xs font-medium text-blue-300 bg-blue-500/10 border border-blue-400/20 rounded-full px-4 py-1.5 mb-4">
              <span className="w-1.5 h-1.5 bg-green-400 rounded-full" />
              Real-time Collaboration
            </span>

            <h1 className="text-3xl sm:text-4xl font-bold mb-3">
              Code Together,
              <span className="text-blue-400"> Build Together.</span>
            </h1>

            <p className="text-sm text-slate-400 max-w-md mx-auto">
              Create a room or join your team in an existing workspace.
              Collaborate and build something amazing together.
            </p>
          </div>

          {/* Main Card */}
          <div className="bg-slate-900/60 border border-slate-700 rounded-2xl shadow-xl overflow-hidden">

            <div className="p-6 sm:p-8">

              <div className="mb-6">
                <h2 className="text-xl font-semibold">
                  Enter Your Workspace
                </h2>
                <p className="text-sm text-slate-400 mt-1">
                  Fill in your details to continue.
                </p>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleJoinRoom();
                }}
                className="space-y-5"
              >

                {/* Name Input */}
                <div>
                  <label
                    htmlFor="userName"
                    className="block text-sm font-medium text-slate-300 mb-2"
                  >
                    Your Name
                  </label>

                  <input
                    type="text"
                    id="userName"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    className="w-full h-10 px-3 bg-slate-800 border border-slate-700 rounded-lg text-sm text-white placeholder:text-slate-500 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-colors"
                    placeholder="Enter your name"
                    required
                  />
                </div>

                {/* Room ID Input */}
                <div>
                  <label
                    htmlFor="roomId"
                    className="block text-sm font-medium text-slate-300 mb-2"
                  >
                    Room ID
                  </label>

                  <input
                    type="text"
                    id="roomId"
                    value={roomId}
                    onChange={(e) => setRoomId(e.target.value)}
                    className="w-full h-10 px-3 bg-slate-800 border border-slate-700 rounded-lg text-sm text-white placeholder:text-slate-500 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-colors"
                    placeholder="Enter room ID to join"
                    required
                  />
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-3 pt-2">

                  <button
                    type="button"
                    onClick={handleGenerateRoom}
                    className="flex-1 h-10 px-4 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition-colors duration-200"
                  >
                    + Create New Room
                  </button>

                  <button
                    type="submit"
                    className="flex-1 h-10 px-4 rounded-lg bg-green-600 hover:bg-green-500 text-white text-sm font-semibold transition-colors duration-200"
                  >
                    Join Room →
                  </button>

                </div>
              </form>
            </div>

            {/* Card Footer */}
            <div className="px-6 py-3 border-t border-slate-700/70 bg-slate-800/50">
              <p className="text-xs text-center text-slate-400">
                Secure workspace · Collaborate with your team in real time
              </p>
            </div>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Collaborate;
