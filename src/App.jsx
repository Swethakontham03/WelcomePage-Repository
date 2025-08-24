import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import WelcomePage from "./pages/Welcomepage.jsx";
import HomePage from "./pages/Homepage.jsx";
import LoginModal from "./components/LoginModal.jsx";
import SignUpModal from "./components/SignUpModal";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<WelcomePage />} />
       <Route path="/login" element={<LoginModal />} />
      <Route path="/signup" element={<SignUpModal />} />
      <Route path="/home" element={<HomePage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
