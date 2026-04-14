import React from "react";
import { useAuth } from "../lib/auth/useAuth";

export default function Home() {
  const { user, logout, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return (
      <div style={{ padding: 20 }}>
        <h2>Not signed in</h2>
        <p>Use the Login or Register links to sign in.</p>
      </div>
    );
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>Welcome</h2>
      <pre>{JSON.stringify(user, null, 2)}</pre>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
