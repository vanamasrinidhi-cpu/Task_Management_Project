import React from "react";

export default function TaskBoard({
  teams,
  setTeams,
  completedTasks,
  setCompletedTasks,
}) {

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

  const completeTask = (task) => {

    const completionTime = new Date().toLocaleTimeString();

    // ✅ store completed task with time
    setCompletedTasks([
      ...completedTasks,
      {
        ...task,
        completedAt: completionTime,
      },
    ]);

    // ✅ remove from active tasks
    const updated = teams.map((team) => {
      if (team.name === task.teamName) {
        return {
          ...team,
          members: team.members.map((member) => {
            if (member.name === task.memberName) {
              return {
                ...member,
                tasks: member.tasks.filter(
                  (_, i) => i !== task.taskIndex
                ),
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
          onClick={() => completeTask(task)}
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