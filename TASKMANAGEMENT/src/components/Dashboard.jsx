import React, { useState } from "react";
import Logo from "../assets/logo.png";
import StatsCard from "./StatsCard";
import TaskBoard from "./Taskboard";
import TeamView from "./TeamView";

export default function Dashboard({ onLogout }) {
  const [view, setView] = useState("stats");

  // ✅ store completed tasks with time
  const [completedTasks, setCompletedTasks] = useState([]);

  const [teams, setTeams] = useState([
    {
      name: "Development",
      members: [
        {
          name: "Rahul",
          tasks: [
            { title: "Fix login bug", due: "10:00 AM" },
            { title: "API integration", due: "12:30 PM" },
          ],
        },
        {
          name: "Priya",
          tasks: [
            { title: "Design dashboard UI", due: "2:00 PM" },
          ],
        },
      ],
    },
    {
      name: "Marketing",
      members: [
        {
          name: "Amit",
          tasks: [
            { title: "Instagram campaign", due: "4:00 PM" },
          ],
        },
      ],
    },
  ]);

  // ✅ stats
  const pendingTasks = teams.reduce(
    (acc, team) =>
      acc +
      team.members.reduce((mAcc, m) => mAcc + m.tasks.length, 0),
    0
  );

  const completedCount = completedTasks.length;
  const totalTasks = pendingTasks + completedCount;

  return (
    <div className="dashboard-container">

      <nav className="navbar">
        <div className="nav-left">
          <img src={Logo} alt="Logo" className="nav-logo" />
          <span onClick={() => setView("stats")}>Stats</span>
          <span onClick={() => setView("tasks")}>Tasks</span>
          <span onClick={() => setView("team")}>Team</span>
        </div>

        <div className="nav-right">
          <span>Profile</span>
          <span onClick={onLogout}>Logout</span>
        </div>
      </nav>

      <div className="main-content">
        {view === "stats" && (
          <div>
            <div className="stats-grid">
              <StatsCard title="Total Tasks" value={totalTasks} />
              <StatsCard title="Completed" value={completedCount} />
              <StatsCard title="Pending" value={pendingTasks} />
            </div>

            {/* ✅ Show completed tasks with time */}
            <h3 style={{ marginTop: "20px" }}>Completed Tasks</h3>
            {completedTasks.length === 0 && <p>No completed tasks yet</p>}

            {completedTasks.map((task, index) => (
              <div key={index} className="glass-card" style={{ marginTop: "10px" }}>
                <h4>{task.title}</h4>
                <p>Team: {task.teamName}</p>
                <p>Member: {task.memberName}</p>
                <p>Completed at: {task.completedAt}</p>
              </div>
            ))}
          </div>
        )}

        {view === "tasks" && (
          <TaskBoard
            teams={teams}
            setTeams={setTeams}
            completedTasks={completedTasks}
            setCompletedTasks={setCompletedTasks}
          />
        )}

        {view === "team" && (
          <TeamView teams={teams} setTeams={setTeams} />
        )}
      </div>
    </div>
  );
}