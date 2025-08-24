import React from "react";

export default function HomePage() {
  const saved = localStorage.getItem("callerTuneUser");
  const user = saved ? JSON.parse(saved) : null;

  return (
    <div className="home">
      <h1>Welcome{user ? `, ${user.username}` : ""}! 🎵</h1>
      <p>You’ve successfully signed up. This is the Home page.</p>
    </div>
  );
}
