import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../../services/AuthContext"; 

import "./auth.css";

function Login() {
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    const springApiUrl = import.meta.env.VITE_SPRING_API_URL || "http://localhost:8080";

    console.log("Login submitted");

    try {
      const response = await fetch(`${springApiUrl}/auth/login`, 
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              email: email.trim(),
              passwordHash: password
            }),
          }
      );

      const data = await response.json().catch(() => null);

      console.log("[LOGIN] Response status:", response.status);

      console.log("[LOGIN] Response data: ", {
        userId: data?.userId,
        username: data?.username,
        email: data?.email,
        role: data?.role,
        hasToken: Boolean(data?.token)
      });

      if (!response.ok) {
        console.error("Backend login error:", data)

        throw new Error(data?.message || data?.error ||
          `Login failed (${response.status})`);
      }

      if (!data.token) {
        throw new Error("Authentication token missing!");
      }

      const userData = {
        userId: data.userId,
        username: data.username,
        email: data.email,
        role: data.role
      };

      login(userData, data.token);
        
      console.log("Login successful: ", data.username, data.role);

      if (data.role === "ADMINISTRATOR") {
        navigate("/admin", { replace: true });
      } else if (data.role ==="MODERATOR") {
        navigate("/moderator", { replace: true });
      } else {
        navigate("/dashboard", { replace: true });
      }
    } catch (err) {
      console.error("Login failed:", err.message);
      setError(err.message);
    } finally {
      setLoading(false);
    }

  };

  return (
    <main className="auth-page">
      <section className="auth-form-section">
        <div className="auth-container">
          <Link to="/" className="auth-logo">
            <span className="logo-box">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 5.5C6.8 4.9 9.5 5.5 12 7.2V19c-2.5-1.7-5.2-2.3-8-1.7V5.5Z" />
                <path d="M20 5.5c-2.8-.6-5.5 0-8 1.7V19c2.5-1.7 5.2-2.3 8-1.7V5.5Z" />
              </svg>
            </span>
            <span>Readscape</span>
          </Link>

          <div className="auth-copy">
            <div className="eyebrow">
              <span></span>
              YOUR NEXT CHAPTER AWAITS
            </div>

            <h1>
              Welcome back to
              <br />
              Readscape
            </h1>

            <p>
              Continue your reading journey and return to the stories you love.
            </p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="email">Email</label>

              <div className="input-wrapper">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>

                <input
                  id="email"
                  type="text"
                  name="identifier"
                  autoComplete="username"
                  placeholder="reader@example.com"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>

              <div className="input-wrapper">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="5" y="10" width="14" height="10" rx="2" />
                  <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                </svg>

                <input
                  id="password"
                  name="password"
                  autoComplete="current-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="At least 8 characters"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />

                <button
                  className="password-toggle"
                  type="button"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  onClick={() => setShowPassword(!showPassword)}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" />
                    <circle cx="12" cy="12" r="2.5" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="form-options">
              <label className="remember">
                <input type="checkbox" />
                <span>Remember me</span>
              </label>

              <Link to="/forgot-password" className="accent-link">
                Forgot password?
              </Link>
            </div>

            <button className="auth-submit" type="submit" disabled={loading}>
              {loading ? "Signing in..." : "Enter your library"}
              <span>→</span>
            </button>

            <div className="auth-error">
              {error && (
                <p role="alert">
                  {error}
                </p>
              )}
            </div>

          </form>

          <p className="auth-switch">
            New to Readscape? <Link to="/signup">Create an account</Link>
          </p>

        </div>
      </section>

      <CozyReadingVisual caption="Your next chapter awaits." />
    </main>
  );
}

function CozyReadingVisual({ caption }) {
  return (
    <section className="auth-visual" aria-hidden="true">
      <div className="visual-noise"></div>
      <div className="ambient-glow glow-one"></div>
      <div className="ambient-glow glow-two"></div>
      <div className="fireplace-glow"></div>

      <span className="spark spark-one">✦</span>
      <span className="spark spark-two">✧</span>

      <div className="reading-scene">
        <div className="leaf leaf-a"></div>
        <div className="leaf leaf-b"></div>

        <div className="book-stack">
          <div className="book book-top">
            <span className="book-line"></span>
          </div>
          <div className="book book-middle">
            <span className="book-line"></span>
          </div>
          <div className="book book-bottom">
            <span className="book-line"></span>
          </div>
        </div>

        <div className="candle">
          <div className="flame">
            <span></span>
          </div>
          <div className="wick"></div>
          <div className="candle-body">
            <div className="candle-highlight"></div>
          </div>
          <div className="candle-halo"></div>
        </div>

        <div className="mug">
          <div className="mug-body"></div>
          <div className="mug-handle"></div>
          <span className="steam steam-one"></span>
          <span className="steam steam-two"></span>
        </div>

        <div className="bookmark">
          <span></span>
        </div>

        <div className="scene-shadow"></div>
      </div>

      <div className="visual-caption">
        <span className="caption-rule"></span>
        <p>{caption}</p>
      </div>
    </section>
  );
}

export default Login;
