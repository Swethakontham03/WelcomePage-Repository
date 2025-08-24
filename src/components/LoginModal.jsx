import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function LoginModal({ open, onClose }) {
  const [form, setForm] = useState({ username: "", password: "" });
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  if (!open) return null;
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErr("");

    if (!form.username || !form.password) {
      setErr("⚠️ Please fill all fields.");
      return;
    }
    if (form.password.length < 6) {
      setErr("⚠️ Password must be at least 6 characters.");
      return;
    }

    // ✅ Get saved user from localStorage
    const saved = localStorage.getItem("callerTuneUser");
    const savedUser = saved ? JSON.parse(saved) : null;

    if (!savedUser) {
      setErr("⚠️ No account found. Please Sign Up first.");
      return;
    }

    // ✅ Check credentials
    if (
      form.username === savedUser.username &&
      form.password === savedUser.password
    ) {
      console.log("Login successful ✅", form);
      navigate("/home");
      onClose?.();
    } else {
      setErr("⚠️ Invalid username or password.");
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <h2>Login</h2>
        <form onSubmit={handleSubmit} className="modal-form">
          <label>
            Username
            <input
              type="text"
              name="username"
              value={form.username}
              onChange={handleChange}
              placeholder="Enter username"
            />
          </label>
          <label>
            Password
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter password"
            />
          </label>
          {err && <p className="error">{err}</p>}
          <button type="submit" className="primary">Login</button>
        </form>

        <p className="switch-auth">
          Don’t have an account? <Link to="/signup">Sign Up</Link>
        </p>
      </div>
    </div>
  );
}
