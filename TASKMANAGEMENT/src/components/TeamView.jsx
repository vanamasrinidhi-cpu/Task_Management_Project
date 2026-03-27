import React, { useState } from "react";

export default function TeamView({ teams, setTeams }) {
  const [teamName, setTeamName] = useState("");
  const [selectedTeam, setSelectedTeam] = useState("");
  const [memberName, setMemberName] = useState("");
  const [memberRole, setMemberRole] = useState("");
  const [taskTitle, setTaskTitle] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [selectedMember, setSelectedMember] = useState("");

  // Create Team
  const createTeam = () => {
    if (!teamName.trim()) return;

    setTeams([...teams, { name: teamName, members: [] }]);
    setTeamName("");
  };

  // Add Member
  const addMember = () => {
    if (!selectedTeam || !memberName || !memberRole) return;

    const updated = teams.map((team) =>
      team.name === selectedTeam
        ? {
            ...team,
            members: [
              ...team.members,
              { name: memberName, role: memberRole, tasks: [] },
            ],
          }
        : team
    );

    setTeams(updated);
    setMemberName("");
    setMemberRole("");
  };

  // Add Task with Due Date
  const addTask = () => {
    if (!selectedTeam || !selectedMember || !taskTitle || !dueDate) return;

    const updated = teams.map((team) =>
      team.name === selectedTeam
        ? {
            ...team,
            members: team.members.map((member) =>
              member.name === selectedMember
                ? {
                    ...member,
                    tasks: [
                      ...member.tasks,
                      { title: taskTitle, due: dueDate },
                    ],
                  }
                : member
            ),
          }
        : team
    );

    setTeams(updated);
    setTaskTitle("");
    setDueDate("");
  };

  return (
    <div>
      {/* Create Team */}
      <h2>Create Team</h2>
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input
          className="input"
          placeholder="Team Name"
          value={teamName}
          onChange={(e) => setTeamName(e.target.value)}
        />
        <button className="btn" onClick={createTeam}>
          Create
        </button>
      </div>

      {/* Select Team */}
      <select
        className="input"
        value={selectedTeam}
        onChange={(e) => {
          setSelectedTeam(e.target.value);
          setSelectedMember("");
        }}
      >
        <option value="">-- Select Team --</option>
        {teams.map((team, i) => (
          <option key={i} value={team.name}>
            {team.name}
          </option>
        ))}
      </select>

      {/* Add Member */}
      {selectedTeam && (
        <>
          <h3>Add Member</h3>
          <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
            <input
              className="input"
              placeholder="Member Name"
              value={memberName}
              onChange={(e) => setMemberName(e.target.value)}
            />
            <input
              className="input"
              placeholder="Role"
              value={memberRole}
              onChange={(e) => setMemberRole(e.target.value)}
            />
            <button className="btn" onClick={addMember}>
              Add
            </button>
          </div>
        </>
      )}

      {/* Select Member */}
      {selectedTeam && (
        <select
          className="input"
          value={selectedMember}
          onChange={(e) => setSelectedMember(e.target.value)}
        >
          <option value="">-- Select Member --</option>
          {teams
            .find((t) => t.name === selectedTeam)
            ?.members.map((m, i) => (
              <option key={i} value={m.name}>
                {m.name} ({m.role})
              </option>
            ))}
        </select>
      )}

      {/* Add Task */}
      {selectedMember && (
        <div style={{ display: "flex", gap: "10px", marginTop: "15px" }}>
          <input
            className="input"
            placeholder="Task Title"
            value={taskTitle}
            onChange={(e) => setTaskTitle(e.target.value)}
          />
          <input
            type="date"
            className="input"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
          <button className="btn" onClick={addTask}>
            Add Task
          </button>
        </div>
      )}
    </div>
  );
}