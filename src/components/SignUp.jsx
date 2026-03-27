import React, { useState } from "react";
import Logo from "../assets/logo.png";

export default function SignUp({ onSignUp, switchToSignIn }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !password) {
      setError("All fields are required");
      return;
    }
    setError("");
    onSignUp();
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <img src={Logo} alt="Logo" className="auth-logo" />
        <h1 className="auth-title">Task Management</h1>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Name"
            className="input"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="email"
            placeholder="Email"
            className="input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            className="input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {error && <p style={{ color: "red", marginBottom: "15px" }}>{error}</p>}
          <button type="submit" className="btn">Sign Up</button>
        </form>
        <p className="switch-link" onClick={switchToSignIn}>
          Already have an account? Sign In
        </p>
      </div>
    </div>
  );
}
