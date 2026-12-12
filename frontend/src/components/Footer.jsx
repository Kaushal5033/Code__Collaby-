
import React from "react";
import { Link } from "react-router-dom";
import "../styles/utilities.css";

const Footer = () => {
  const links = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Login", path: "/login" },
    { name: "Sign Up", path: "/signup" },
  ];

  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white border-t border-slate-700/60">

      {/* Background glow */}
      <div className="absolute -top-24 left-1/4 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 right-1/4 w-72 h-72 bg-green-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-10 pb-6">

        {/* Main Footer */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-9 md:gap-12">

          {/* Brand */}
          <div className="space-y-4 text-center md:text-left">

            <Link
              to="/"
              className="inline-flex items-center justify-center md:justify-start"
            >
              <span className="text-2xl font-bold tracking-tight bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                Code<span className="text-blue-300">Collaby</span>
              </span>
            </Link>

            <p className="text-slate-400 text-sm leading-6 max-w-xs mx-auto md:mx-0">
              Empowering developers to collaborate, share ideas and
              create amazing projects together.
            </p>

            <div className="inline-flex items-center gap-2 text-xs text-slate-400 bg-slate-700/40 border border-slate-600/40 rounded-full px-3 py-2">
              <span className="w-2 h-2 rounded-full bg-green-400" />
              Built for developers, by developers.
            </div>
          </div>

          {/* Quick Links */}
          <div className="text-center md:text-left">

            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3">
              {links.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-slate-400 hover:text-blue-400 transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="text-center md:text-left">

            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-5">
              Contact Us
            </h3>

            <ul className="space-y-4 text-sm text-slate-400">

              <li className="flex items-center justify-center md:justify-start gap-3">
                <span className="text-blue-400">✉</span>
                <span>codecollabyy@gmail.com</span>
              </li>

              <li className="flex items-center justify-center md:justify-start gap-3">
                <span className="text-blue-400">☎</span>
                <span>+91 8744968272, +91 8595433405</span>
              </li>

              <li className="flex items-center justify-center md:justify-start gap-3">
                <span className="text-blue-400">⌖</span>
                <span>Delhi, India</span>
              </li>

            </ul>
          </div>

        </div>

        {/* Copyright */}
        <div className="border-t border-slate-700/70 mt-9 pt-5">

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-center">

            <p className="text-xs text-slate-500">
              © {new Date().getFullYear()} Code Collaby. All rights reserved.
            </p>

            <p className="text-xs text-slate-500">
              Made with <span className="text-red-400">♥</span> for developers
            </p>

          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;
