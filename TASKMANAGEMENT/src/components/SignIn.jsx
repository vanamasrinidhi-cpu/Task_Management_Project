import React, { useState } from "react";
import Logo from "../assets/logo.png";

export default function SignIn({ onLogin, switchToSignUp }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Invalid email or password");
      return;
    }
    setError("");
    onLogin();
  };

  return (
    <div className="auth-container">

      {/* LEFT SIDE */}
      <div className="left-section">
        <div className="hero-text">
          <h1>Dynamic Task Management</h1>
          <p>
            Organize your workflow, track progress, and manage tasks
            efficiently with a powerful smart system.
          </p>
        </div>

        <div className="auth-card">
          <h2 className="auth-title">Sign In</h2>

          <form onSubmit={handleSubmit}>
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

            {error && (
              <p style={{ color: "red", marginBottom: "15px" }}>
                {error}
              </p>
            )}

            <button type="submit" className="btn">
              Sign In
            </button>
          </form>

          <p className="switch-link" onClick={switchToSignUp}>
            Don't have an account? Sign Up
          </p>
        </div>
      </div>

      {/* RIGHT SIDE IMAGE */}
      <div className="right-section">
        <img src={Logo} alt="Logo" className="auth-logo" />
      </div>

    </div>
  );
}