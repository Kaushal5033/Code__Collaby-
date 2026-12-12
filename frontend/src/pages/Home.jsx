import React, { useState, useEffect, useCallback, lazy, Suspense } from "react";
import {Link} from "react-router-dom";
import axios from "axios";
import Loader from "../components/Loader";
import "../styles/utilities.css";

// Lazy load Navbar & Footer to reduce initial bundle
const Navbar = lazy(() => import("../components/Navbar"));
const Footer = lazy(() => import("../components/Footer"));

const BASE_URL = import.meta.env.VITE_BACKEND_URL;

const Home = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [userName, setUserName] = useState("");

  // Use useCallback to avoid re-creating function

  const getUserData = useCallback(async () => {
    try {
      const res = await axios.get(`${BASE_URL}/api/users/dashboard`, {
        withCredentials: true,
      });

      const userData = res.data?.data;
      if (userData) {
        setIsAuthenticated(true);
        setUserName(userData.fullName || "");
        
      }
    } catch (error) {
      // Guest user (401) hone par error toast mat dikhayein, bas logged-out state rakhein
      setUserName("");
      setIsAuthenticated(false);
    }
    finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    getUserData();
  }, [getUserData]);

    if (loading) return <Loader />;

  return (
    <>
      {/* Lazy load Navbar/Footer */}
      <Suspense fallback={<div className="h-16 bg-black/20"></div>}>
        <Navbar />
      </Suspense>

      <div
        className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-8 bg-cover bg-center relative"
        style={{ backgroundImage: `url(/bg.svg)` }} // load from public folder, not bundle
      >
        <div className="relative z-10 w-full mx-auto max-w-4xl p-4 sm:p-6 md:p-10 rounded-3xl bg-white/10 backdrop-blur-xl ring-1 ring-white/30 shadow-2xl text-center space-y-6 sm:space-y-10">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white drop-shadow-lg">
            {isAuthenticated ? (
              <>
                Welcome back, <span className="home-title">{userName}!</span>
              </>
            ) : (
              <>
                Welcome to{" "}
                <span className="home-title">
                  Code<span className="text-blue-400">Collaby</span>
                </span>
              </>
            )}
          </h1>

          <p className="text-lg sm:text-xl md:text-2xl text-white/80 drop-shadow">
            {isAuthenticated
              ? "Ready to start coding with your team?"
              : "Start collaborating with your team in real-time. Share ideas, work together, and achieve more."}
          </p>

          <div className="space-y-4 sm:space-y-6">
            {isAuthenticated ? (
              <Link to="/collaborate" className="home-title-span">
                Start Coding Now
              </Link>
            ) : (
              <>
                <Link to="/login" className="home-title-span">
                  Start Collaboration
                </Link>
                <div className="text-white/80 text-sm sm:text-base">
                  Don&apos;t have an account?{" "}
                  <Link
                    to="/signup"
                    className="text-white font-semibold underline hover:text-blue-300 transition"
                  >
                    Sign up here
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <Suspense fallback={<div className="h-16 bg-black/20"></div>}>
        <Footer />
      </Suspense>
    </>
  );
};

export default Home;
