import React from "react";
import { useAuth } from "../lib/auth/useAuth";

export default function Home() {
  const { user, logout, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return (
      <div className="app-container">
        <div className="card center">
          <h2>Not signed in</h2>
          <p>Use the Login or Register links to sign in.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      <div className="card">
        <h2>Welcome</h2>
        <pre>{JSON.stringify(user, null, 2)}</pre>
        <div className="spaced">
          <button className="btn btn-ghost" onClick={logout}>
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
