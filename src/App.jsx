import React, { useState } from "react";
import FrontPage from "./components/FrontPage";
import SignIn from "./components/SignIn";
import SignUp from "./components/SignUp";
import Dashboard from "./components/Dashboard";

export default function App() {
  const [page, setPage] = useState("front"); // front / signin / signup / dashboard

  return (
    <>
      {page === "front" && <FrontPage goToSignIn={() => setPage("signin")} goToSignUp={() => setPage("signup")} />}
      {page === "signin" && <SignIn onLogin={() => setPage("dashboard")} switchToSignUp={() => setPage("signup")} />}
      {page === "signup" && <SignUp onSignUp={() => setPage("dashboard")} switchToSignIn={() => setPage("signin")} />}
      {page === "dashboard" && <Dashboard />}
    </>
  );
}
