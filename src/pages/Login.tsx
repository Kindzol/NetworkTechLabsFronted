import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLeaf, faLock, faUser } from "@fortawesome/free-solid-svg-icons";
import { Checkbox, TextField, Button } from "@mui/material";
import "./Login.css"; // Upewnij się, że importujesz plik CSS

interface LoginRequest {
  username: string;
  password: string;
}

interface LoginResponse {
  token: string;
}

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [rememberMe, setRememberMe] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("http://localhost:8080/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          password,
        } as LoginRequest),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Login failed");
      }

      const data: LoginResponse = await response.json();
      localStorage.setItem("authToken", data.token);
      navigate("/home");
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unknown error occurred");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-content">
        <div className="logo-section">
          <div className="logo-content">
            <FontAwesomeIcon icon={faLeaf} className="logo-icon" />
            <h1>BotaniCare</h1>
            <p className="tagline" style={{ color: "#b2d8b2" }}>
              Welcome back to your plant-based healthcare platform
            </p>
          </div>
        </div>

        <div className="form-section">
          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="input-group">
              <label htmlFor="username">Username or Email</label>
              <div className="input-wrapper">
                <TextField
                  id="username"
                  fullWidth
                  variant="outlined"
                  placeholder="Enter your username or email"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  // Usunięto InputProps.style, teraz style są w CSS
                />
                <FontAwesomeIcon icon={faUser} className="input-icon" />
              </div>
            </div>

            <div className="input-group">
              <label htmlFor="password">Password</label>
              <div className="input-wrapper">
                <TextField
                  id="password"
                  fullWidth
                  type="password"
                  variant="outlined"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  // Usunięto InputProps.style, teraz style są w CSS
                />
                <FontAwesomeIcon icon={faLock} className="input-icon" />
              </div>
            </div>

            <div className="remember-forgot">
              <div className="remember-me">
                <Checkbox
                  id="remember"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  // Usunięto sx, teraz style są w CSS
                />
                <label htmlFor="remember">Remember me</label>
              </div>
              <div className="forgot-password">
                <Link to="/forgot-password">Forgot password?</Link>
              </div>
            </div>

            <Button
              type="submit"
              variant="contained"
              fullWidth
              color="primary" // Ważne, aby Material-UI wiedział, że to przycisk primary, co pozwoli nam go ostylować przez `.MuiButton-containedPrimary`
              // Usunięto sx, teraz style są w CSS
              disabled={loading}
            >
              {loading ? "Logging in..." : "LOGIN"}
            </Button>

            {error && <div className="error-message">{error}</div>}

            <div className="auth-footer">
              Don't have an account? <Link to="/register">Sign up</Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
