import React, { useState } from "react";
import Logo from "../assets/logo.png";
import StatsCard from "./StatsCard";
import TaskBoard from "./Taskboard";
import TeamView from "./TeamView";

export default function Dashboard({ onLogout }) {
  const [view, setView] = useState("stats");
  const [teams, setTeams] = useState([]);

  return (
    <div className="dashboard-container">

      {/* TOP NAVBAR */}
      <nav className="navbar">
        <div className="nav-left">
          <img src={Logo} alt="Logo" className="nav-logo" />
          <span className="nav-item" onClick={() => setView("stats")}>Stats</span>
          <span className="nav-item" onClick={() => setView("tasks")}>Tasks</span>
          <span className="nav-item" onClick={() => setView("team")}>Team</span>
        </div>

        <div className="nav-right">
          <span className="nav-item">Profile</span>
          <span className="nav-item logout" onClick={onLogout}>Logout</span>
        </div>
      </nav>

      {/* MAIN CONTENT */}
      <div className="main-content">
        {view === "stats" && (
          <div className="stats-grid">
            <StatsCard title="Total Tasks" value={20} />
            <StatsCard title="Completed" value={12} />
            <StatsCard title="Pending" value={8} />
          </div>
        )}

        {view === "tasks" && (
          <TaskBoard teams={teams} />
        )}

        {view === "team" && (
          <TeamView teams={teams} setTeams={setTeams} />
        )}
      </div>

    </div>
  );
}