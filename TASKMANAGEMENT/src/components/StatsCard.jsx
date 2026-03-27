import React from "react";

export default function StatsCard({ title, value }) {
  return (
    <div className="glass-card" style={{ textAlign: "center" }}>
      <h2 style={{ fontSize: "2rem", margin: "0" }}>{value}</h2>
      <p style={{ margin: "5px 0 0 0", fontWeight: 500 }}>{title}</p>
    </div>
  );
}
