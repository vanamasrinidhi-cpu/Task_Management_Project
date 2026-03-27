import React from "react";
import Logo from "../assets/logo.png";

export default function FrontPage({ goToSignIn, goToSignUp }) {
  return (
    <div className="frontpage">

      {/* LEFT SECTION */}
      <div className="front-left">
        <h1>Dynamic Task Management</h1>
        <p>
          Manage your tasks, collaborate with your team, and track
          your progress seamlessly in one powerful platform.
        </p>

        <div className="front-buttons">
          <button className="btn" onClick={goToSignIn}>Sign In</button>
          <button className="btn secondary" onClick={goToSignUp}>Sign Up</button>
        </div>
      </div>

      {/* RIGHT SECTION */}
      <div className="front-right">
        <img src={Logo} alt="Logo" className="front-logo" />
      </div>

    </div>
  );
}