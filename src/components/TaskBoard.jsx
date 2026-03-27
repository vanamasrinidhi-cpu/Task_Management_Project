import React from "react";

export default function TaskBoard({ teams, setTeams }) {

  // Collect all tasks from all teams
  const allTasks = teams.flatMap((team) =>
    team.members.flatMap((member) =>
      member.tasks.map((task, index) => ({
        ...task,
        teamName: team.name,
        memberName: member.name,
        taskIndex: index,
      }))
    )
  );

  // Remove task when clicked (completed)
  const completeTask = (teamName, memberName, taskIndex) => {
    const updated = teams.map((team) => {
      if (team.name === teamName) {
        return {
          ...team,
          members: team.members.map((member) => {
            if (member.name === memberName) {
              return {
                ...member,
                tasks: member.tasks.filter((_, i) => i !== taskIndex),
              };
            }
            return member;
          }),
        };
      }
      return team;
    });

    setTeams(updated);
  };

  return (
    <div>
      <h2>All Team Tasks</h2>

      {allTasks.length === 0 && <p>No tasks available</p>}

      {allTasks.map((task, index) => (
        <div
          key={index}
          className="glass-card"
          style={{ marginBottom: "15px", cursor: "pointer" }}
          onClick={() =>
            completeTask(task.teamName, task.memberName, task.taskIndex)
          }
        >
          <h3>{task.title}</h3>
          <p>Team: {task.teamName}</p>
          <p>Member: {task.memberName}</p>
          <p>Due: {task.due}</p>
          <small>Click to mark complete</small>
        </div>
      ))}
    </div>
  );
}