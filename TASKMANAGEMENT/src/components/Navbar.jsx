import React from "react";

export default function Navbar() {
  return (
    <div className="bg-white/20 backdrop-blur-lg p-4 text-white shadow-lg flex justify-between items-center">
      <h2 className="text-xl font-semibold">Team Task Manager</h2>
      <button className="bg-pink-500 px-4 py-2 rounded-xl hover:scale-105 transition-transform duration-300">
        Logout
      </button>
    </div>
  );
}
