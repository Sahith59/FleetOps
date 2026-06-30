"use client";

import { useState } from "react";

export default function AuthPanel() {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [name, setName] = useState("Nora Singh");
  const [email, setEmail] = useState("nora@fleetops.test");
  const [password, setPassword] = useState("demo1234");
  const [status, setStatus] = useState("Password for all demo accounts: demo1234");

  async function submit() {
    setStatus(mode === "login" ? "Signing in..." : "Creating session...");
    const response = await fetch(`/api/${mode}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password })
    });
    const json = await response.json();
    if (!response.ok) {
      setStatus(json.error || "Authentication failed.");
      return;
    }
    window.location.reload();
  }

  return (
    <div className="auth-panel">
      <h3>Operator access</h3>
      <div className="tabs">
        <button className={mode === "login" ? "active" : ""} onClick={() => setMode("login")} type="button">
          Login
        </button>
        <button className={mode === "signup" ? "active" : ""} onClick={() => setMode("signup")} type="button">
          Signup
        </button>
      </div>

      {mode === "signup" ? (
        <label className="field">
          <span>Name</span>
          <input value={name} onChange={(event) => setName(event.target.value)} />
        </label>
      ) : null}
      <label className="field">
        <span>Email</span>
        <input value={email} onChange={(event) => setEmail(event.target.value)} />
      </label>
      <label className="field">
        <span>Password</span>
        <input value={password} type="password" onChange={(event) => setPassword(event.target.value)} />
      </label>
      <button className="primary" type="button" onClick={() => void submit()}>
        {mode === "login" ? "Sign in" : "Create session"}
      </button>

      <div className="matrix">
        <h4>Demo identities</h4>
        <div className="matrix-row">
          <span>Nora Singh</span>
          <button className="secondary" type="button" onClick={() => setEmail("nora@fleetops.test")}>
            nora@fleetops.test
          </button>
        </div>
        <div className="matrix-row">
          <span>Eli Morgan</span>
          <button className="secondary" type="button" onClick={() => setEmail("eli@fleetops.test")}>
            eli@fleetops.test
          </button>
        </div>
        <div className="matrix-row">
          <span>Priya Rao</span>
          <button className="secondary" type="button" onClick={() => setEmail("priya@fleetops.test")}>
            priya@fleetops.test
          </button>
        </div>
        <p className="status-line">{status}</p>
      </div>
    </div>
  );
}
