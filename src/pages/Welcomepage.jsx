import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import girlImg from "../assets/girl-music.png";
import SignUpModal from "../components/SignUpModal.jsx";
import LoginModal from "../components/LoginModal.jsx";

export default function WelcomePage() {
  const [openSignup, setOpenSignup] = useState(false);
  const [openLogin, setOpenLogin] = useState(false);
  const navigate = useNavigate();

  const handleSuccess = (user) => {
    // Optionally persist
    localStorage.setItem("callerTuneUser", JSON.stringify(user));
    navigate("/home", { replace: true });
  };

 

  return (
    <div className="welcome-container">
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="logo">CallerTune</div>
        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#features">Features</a></li>
          <li><a href="#contact">Contact</a></li>
          <li>
            <button className="nav-login" onClick={() => setOpenLogin(true)}>
              Login
            </button>
          </li>
          <li>
            <button className="nav-signup" onClick={() => setOpenSignup(true)}>
              Sign up
            </button>
          </li>
        </ul>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-text">
          <h3 className="welcome">Welcome to CRBT Portal</h3>
          <h1><span>Redefine Every Call</span> with Music That Speaks for You</h1>
          <p className="subline">Transform your caller tune into an identity, not just a sound.</p>
          
        </div>

        <div className="hero-image">
          <img src={girlImg} alt="Girl with headphones" />
        </div>

        {/* Floating music notes */}
        <div className="notes">
          <span className="note purple n1">♪</span>
          <span className="note orange n2">♫</span>
          <span className="note purple n3">♪</span>
          <span className="note orange n4">♬</span>
          <span className="note purple n5">♫</span>
          <span className="note orange n6">♪</span>
          <span className="note purple n7">♩</span>
          <span className="note orange n8">♪</span>
          <span className="note purple n9">♫</span>
          <span className="note orange n10">♪</span>
        </div>
      </section>

      {/* Dummy sections so the top links have anchors */}
      <section id="about" className="spacer" />
      <section id="features" className="spacer" />
      <section id="contact" className="spacer" />

      {/* LOGIN MODAL */}
      <LoginModal
        open={openLogin}
        onClose={() => setOpenLogin(false)}
        onSuccess={handleSuccess}
        onSignupRedirect={() => {
          setOpenLogin(false);
          setOpenSignup(true);
        }}
      />

       {/* SIGN UP MODAL */}
      <SignUpModal
        open={openSignup}
        onClose={() => setOpenSignup(false)}
        onSuccess={handleSuccess}
        onLoginRedirect={() => {
          setOpenSignup(false);
          setOpenLogin(true);
        }}
      />
    </div>
  );
}
