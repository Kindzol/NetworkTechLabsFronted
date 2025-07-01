import React, { useState } from "react";
import { Link } from "react-router-dom";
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
            <i className="fa-solid fa-leaf" style={{ color: "#fff", fontSize: "3.5rem" }}></i>
            </div>
          <h1>BotaniCare</h1>
          <p className="tagline" style={{ color: "#b2d8b2" }}>
            Discover plant-based pharmaceutical solutions that care for your body 
            and respect the planet.
          </p>
        </div>

        <div className="form-section">
          <h2>Create Your Account</h2>

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="input-group">
              <label htmlFor="name">Username</label>
                <div className="input-wrapper">
                <input
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your username"
                  required
                />
                <span className="input-icon">
                  <i className="fa-solid fa-user"></i>
                </span>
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
                <span className="input-icon">
                  <i className="fa-solid fa-envelope"></i>
                </span>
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
                <span className="input-icon">
                  <i className="fa-solid fa-lock"></i>
                </span>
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
                <span className="input-icon">
                  <i className="fa-solid fa-lock"></i>
                </span>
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
