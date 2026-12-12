
import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { HiMenu, HiX } from "react-icons/hi";
import { getUserId, logout } from "../utils/userUtils";
import toast from "react-hot-toast";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const userId = getUserId();

  const login_profile = () => {
    if (userId) {
      navigate("/edit-profile");
    } else {
      navigate("/login");
    }
  };

  const dashboard_about = () => {
    if (userId) {
      navigate("/dashboard");
    } else {
      navigate("/about");
    }
  };

  const signup_logout = async () => {
    if (userId) {
      setLoading(true);
      await logout();
      navigate("/login");
      toast.success("Logout successful!", {
        id: "logout-success",
        duration: 3000,
      });
    } else {
      navigate("/signup");
    }
  };

  const navClass = ({ isActive }) =>
    `relative px-3 py-2 text-sm font-medium transition-colors duration-200 ${
      isActive
        ? "text-blue-400"
        : "text-slate-300 hover:text-white"
    }`;

  const mobileNavClass = ({ isActive }) =>
    `block w-full px-4 py-2.5 rounded-lg text-sm font-medium transition-colors duration-200 ${
      isActive
        ? "bg-blue-500/10 text-blue-400"
        : "text-slate-300 hover:bg-slate-700/50 hover:text-white"
    }`;

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-slate-900/95 backdrop-blur-xl border-b border-slate-700/70 shadow-lg shadow-black/10">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Main Navbar */}
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <div className="flex-shrink-0">
            <NavLink
              to="/"
              className="flex items-center"
              onClick={() => setIsMenuOpen(false)}
            >
              <span className="text-2xl font-bold tracking-tight bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                Code<span className="text-blue-300">Collaby</span>
              </span>
            </NavLink>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-2">

            <NavLink to="/" className={navClass}>
              Home
            </NavLink>

            <button
              type="button"
              onClick={dashboard_about}
              className="px-3 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors duration-200"
            >
              {userId ? "Dashboard" : "About"}
            </button>

            <NavLink to="/collaborate" className={navClass}>
              Collaborate
            </NavLink>

          </div>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center gap-3">

            <button
              type="button"
              onClick={login_profile}
              className="px-4 py-2 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-700/60 transition-colors duration-200"
            >
              {userId ? "Your Profile" : "Login"}
            </button>

            <button
              type="button"
              onClick={signup_logout}
              disabled={loading}
              className={`min-w-[95px] px-4 py-2 rounded-lg text-sm font-semibold text-white transition-colors duration-200 disabled:opacity-60 ${
                userId
                  ? "bg-red-600 hover:bg-red-500"
                  : "bg-blue-600 hover:bg-blue-500"
              }`}
            >
              {loading ? (
                <img
                  src="/load2.svg"
                  alt="Loading..."
                  className="w-5 h-5 mx-auto animate-spin"
                />
              ) : userId ? (
                "Logout"
              ) : (
                "Sign Up"
              )}
            </button>

          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <button
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-700/60 transition-colors"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? (
                <HiX className="h-6 w-6" />
              ) : (
                <HiMenu className="h-6 w-6" />
              )}
            </button>
          </div>

        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-slate-700/70 py-4">

            <div className="space-y-1">

              <NavLink
                to="/"
                className={mobileNavClass}
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </NavLink>

              <button
                type="button"
                onClick={() => {
                  setIsMenuOpen(false);
                  dashboard_about();
                }}
                className="block w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium text-slate-300 hover:bg-slate-700/50 hover:text-white transition-colors"
              >
                {userId ? "Dashboard" : "About"}
              </button>

              <NavLink
                to="/collaborate"
                className={mobileNavClass}
                onClick={() => setIsMenuOpen(false)}
              >
                Collaborate
              </NavLink>

            </div>

            {/* Mobile Auth */}
            <div className="mt-4 pt-4 border-t border-slate-700/70 grid grid-cols-2 gap-3">

              <button
                type="button"
                onClick={() => {
                  setIsMenuOpen(false);
                  login_profile();
                }}
                className="px-3 py-2.5 rounded-lg border border-slate-600 text-slate-200 text-sm font-medium hover:bg-slate-700 transition-colors"
              >
                {userId ? "Your Profile" : "Login"}
              </button>

              <button
                type="button"
                onClick={async () => {
                  setIsMenuOpen(false);
                  await signup_logout();
                }}
                disabled={loading}
                className={`px-3 py-2.5 rounded-lg text-white text-sm font-semibold transition-colors disabled:opacity-60 ${
                  userId
                    ? "bg-red-600 hover:bg-red-500"
                    : "bg-blue-600 hover:bg-blue-500"
                }`}
              >
                {loading ? "Please wait..." : userId ? "Logout" : "Sign Up"}
              </button>

            </div>

          </div>
        )}

      </div>
    </nav>
  );
};

export default Navbar;
