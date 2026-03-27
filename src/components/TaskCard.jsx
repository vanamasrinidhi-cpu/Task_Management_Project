import React from "react";

export default function TaskCard({ title }) {
  return (
    <div className="bg-white/30 backdrop-blur-md p-4 rounded-xl text-white shadow-lg mb-4 hover:scale-105 transition-transform duration-300">
      <h3 className="font-semibold">{title}</h3>
      <p className="text-sm opacity-80">Deadline: 25 Feb</p>
    </div>
  );
}
