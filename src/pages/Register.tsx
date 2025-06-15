import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaUser, FaEnvelope, FaLock, FaLeaf } from "react-icons/fa6"; // Updated import
import "./Register.css";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert("Passwords don't match");
      return;
    }
    console.log("Registration info:", { name, email, password });
  };

  return (
    <div className="background">
      <div className="register-container">
        <div className="logo-section">
          <div className="logo-icon">
            <FaLeaf />
          </div>
          <h1>BotaniCare</h1>
          <p className="tagline" style={{ color: "#b2d8b2" }}>
            Discover plant-based health solutions that support your body and
            protect the planet. Together, let's grow a greener, healthier
            future.
          </p>
        </div>

        <div className="form-section">
          <h2>Create Your Account</h2>

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="input-group">
              <label htmlFor="name">Full Name</label>
              <div className="input-wrapper">
                <input
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  required
                />
                <FaUser className="input-icon" />
              </div>
            </div>

            <div className="input-group">
              <label htmlFor="email">Email</label>
              <div className="input-wrapper">
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                />
                <FaEnvelope className="input-icon" />
              </div>
            </div>

            <div className="input-group">
              <label htmlFor="password">Password</label>
              <div className="input-wrapper">
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create password"
                  required
                />
                <FaLock className="input-icon" />
              </div>
            </div>

            <div className="input-group">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <div className="input-wrapper">
                <input
                  type="password"
                  id="confirmPassword"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm your password"
                  required
                />
                <FaLock className="input-icon" />
              </div>
            </div>

            <div className="button-container">
              <button type="submit" className="btn">
                REGISTER
              </button>
            </div>
          </form>

          <div className="auth-footer">
            Already registered? <Link to="/">Sign in here</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;
