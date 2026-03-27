import React from "react";

export default function Sidebar({ setPage }) {
  return (
    <div className="w-64 bg-white/20 backdrop-blur-lg text-white p-6 shadow-2xl">
      <h1 className="text-2xl font-bold mb-8">🚀 TaskFlow</h1>

      <ul className="space-y-4">
        <li
          className="cursor-pointer hover:text-yellow-300 transition-colors"
          onClick={() => setPage("dashboard")}
        >
          Dashboard
        </li>
        <li
          className="cursor-pointer hover:text-yellow-300 transition-colors"
          onClick={() => setPage("create")}
        >
          Create Task
        </li>
        <li
          className="cursor-pointer hover:text-yellow-300 transition-colors"
          onClick={() => setPage("team")}
        >
          Team View
        </li>
      </ul>
    </div>
  );
}
