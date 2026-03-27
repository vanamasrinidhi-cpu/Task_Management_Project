import React from "react";

export default function CreateTask() {
  return (
    <div className="bg-white/30 backdrop-blur-md p-8 rounded-2xl text-white shadow-xl max-w-xl">
      <h2 className="text-2xl font-bold mb-6">Create New Task</h2>

      <input
        type="text"
        placeholder="Task Title"
        className="w-full p-3 mb-4 rounded-xl bg-white/20 outline-none"
      />

      <textarea
        placeholder="Description"
        className="w-full p-3 mb-4 rounded-xl bg-white/20 outline-none"
      />

      <button className="bg-pink-500 px-6 py-3 rounded-xl hover:scale-105 transition-transform duration-300">
        Add Task
      </button>
    </div>
  );
}
