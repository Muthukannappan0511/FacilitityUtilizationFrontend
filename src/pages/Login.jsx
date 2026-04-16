import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../auth/AuthService";
import "../styles/login.css";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const isValidEmail = (value) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  const handleLogin = async () => {
    if (isLoading) return; // ✅ block duplicate submits

    setError("");

    const cleanEmail = email.trim();

    // ✅ Client-side validation
    if (!cleanEmail) {
      setError("Email address is required");
      return;
    }

    if (!isValidEmail(cleanEmail)) {
      setError("Enter a valid email address");
      return;
    }

    if (!password) {
      setError("Password is required");
      return;
    }

    if (password.length < 6) {
      setError("Invalid email or password");
      return;
    }

    try {
      setIsLoading(true);

      const res = await login(cleanEmail, password);

      localStorage.setItem("token", res.token);
      localStorage.setItem("role", res.role);
      localStorage.setItem("email", cleanEmail);

      // ✅ Role based routing
      switch (res.role) {
        case "EMPLOYEE":
          navigate("/employee/dashboard");
          break;
        case "BRANCH_ADMIN":
          navigate("/branch-admin/dashboard");
          break;
        case "SUPER_ADMIN":
          navigate("/super-admin");
          break;
        case "MANAGER":
          navigate("/manager");
          break;
        default:
          navigate("/");
      }

    } catch {
      // ✅ no sensitive info leaking
      setError("Invalid email or password");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-container">
        <h5 className="login-title">Sign in</h5>
        <p className="login-sub">Access your workspace</p>

        <div className="login-card">
          {error && (
            <div className="login-error">
              {error}
            </div>
          )}

          <div className="login-field">
            <label>Email address</label>
            <input
              type="email"
              value={email}
              placeholder="name@company.com"
              disabled={isLoading}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="login-field">
            <label>Password</label>
            <input
              type="password"
              value={password}
              placeholder="••••••••"
              disabled={isLoading}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) =>
                e.key === "Enter" && handleLogin()
              }
            />
          </div>

          <button
            className="login-btn"
            disabled={isLoading}
            onClick={handleLogin}
          >
            {isLoading ? "Signing in..." : "Login"}
          </button>
        </div>
      </div>
    </div>
  );
}
