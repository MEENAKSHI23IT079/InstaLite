// src/components/Signup.js
import React, { useRef, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import './Signup.css'; // Add this if not already

export default function Signup() {
  const emailRef = useRef();
  const passwordRef = useRef();
  const { signup, loginWithGoogle } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      setError("");
      await signup(emailRef.current.value, passwordRef.current.value);
      navigate("/feed");
    } catch {
      setError("Failed to create account");
    }
  }

  async function handleGoogleSignup() {
    try {
      setError("");
      await loginWithGoogle();
      navigate("/feed");
    } catch {
      setError("Google sign-in failed");
    }
  }

  return (
    <div className="signup-container">
      <div className="auth-box">
        <h2 className="auth-title">Sign Up</h2>
        {error && <p className="auth-error">{error}</p>}
        <form onSubmit={handleSubmit}>
          <input type="email" ref={emailRef} placeholder="Email" className="auth-input" required />
          <input type="password" ref={passwordRef} placeholder="Password" className="auth-input" required />
          <button type="submit" className="auth-button">Sign Up</button>
        </form>

        <div className="auth-divider">or</div>

        <button onClick={handleGoogleSignup} className="google-button">
          Continue with Google
        </button>
      </div>
    </div>
  );
}
