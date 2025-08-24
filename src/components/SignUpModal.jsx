import React, { useState } from "react";
import { Link } from "react-router-dom";  // <-- import Link

export default function SignUpModal({ open, onClose, onSuccess ,onLogin}) {
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [err, setErr] = useState("");

  if (!open) return null;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErr("");

    if (!form.username || !form.email || !form.password) {
      setErr("Please fill all fields.");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(form.email)) {
      setErr("Enter a valid email.");
      return;
    }
    if (form.password.length < 6) {
      setErr("Password must be at least 6 characters.");
      return;
    }

    onSuccess(form);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        <h2>Create your account</h2>
        <form onSubmit={handleSubmit} className="modal-form">
          <label>
            Username
            <input
              type="text"
              name="username"
              value={form.username}
              onChange={handleChange}
              placeholder="e.g., swetha_123"
            />
          </label>
          <label>
            Email
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
            />
          </label>
          <label>
            Password
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Min 6 characters"
            />
          </label>
          {err && <p className="error">{err}</p>}
          <button type="submit" className="primary">Sign up</button>
        </form>

        {/* 👇 Added login link */}
        <p style={{ marginTop: "12px", fontSize: "14px" }}>
          Already have an account?{" "}
          <button
            type="button"
            className="link-btn"
            onClick={() => { onClose?.(); onLogin?.(); }}
          >
            Login
          </button>
        </p>
      </div>
    </div>
  );
}
