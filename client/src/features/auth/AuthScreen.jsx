import React, { useState, useMemo } from "react";
import {
  Moon,
  Sparkles,
  Sun,
  Eye,
  EyeOff,
  Shield,
  Zap,
  Target,
  CheckCircle2,
  Circle,
  Lock,
  Mail,
  User,
} from "lucide-react";
import { useAuth } from "./AuthContext";
import "./auth.css";

const PASSWORD_RULES = [
  { id: "uppercase", label: "Use a capital letter (A–Z)", test: (p) => /[A-Z]/.test(p) },
  { id: "lowercase", label: "Use a small letter (a–z)", test: (p) => /[a-z]/.test(p) },
  { id: "number", label: "Use a number (0–9)", test: (p) => /[0-9]/.test(p) },
  { id: "special", label: "Use a special character (!@#$…)", test: (p) => /[^A-Za-z0-9]/.test(p) },
  { id: "length", label: "Minimum 8 characters", test: (p) => p.length >= 8 },
];

export default function AuthScreen({ isDark, onToggleTheme }) {
  const { login, register, continueAsGuest } = useAuth();
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const passwordChecks = useMemo(
    () => PASSWORD_RULES.map((rule) => ({ ...rule, passed: rule.test(form.password) })),
    [form.password]
  );

  const passedCount = passwordChecks.filter((c) => c.passed).length;
  const allPassed = passedCount === PASSWORD_RULES.length;

  const strengthPercent = (passedCount / PASSWORD_RULES.length) * 100;
  const strengthLabel =
    passedCount === 0
      ? ""
      : passedCount <= 2
        ? "Weak"
        : passedCount <= 4
          ? "Fair"
          : "Strong";
  const strengthColor =
    passedCount <= 2 ? "#ef4444" : passedCount <= 4 ? "#f59e0b" : "#22c55e";

  const submit = async (e) => {
    e.preventDefault();
    if (mode === "register" && !allPassed) {
      setError("Please fulfil all password requirements.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      mode === "login" ? await login(form) : await register(form);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      {/* ─── Left Hero Panel ─── */}
      <div className="auth-hero">
        <div className="auth-hero-content">
          {/* Floating decorative orbs */}
          <div className="auth-orb auth-orb-1" />
          <div className="auth-orb auth-orb-2" />
          <div className="auth-orb auth-orb-3" />

          <div className="auth-hero-badge">
            <Sparkles size={14} />
            Smart Task Management
          </div>

          <h2 className="auth-hero-title">
            Organize your life,
            <br />
            <span>one task at a time.</span>
          </h2>

          <p className="auth-hero-desc">
            Planora helps you plan, prioritize, and accomplish your goals with
            AI&#8209;powered insights and a beautiful interface.
          </p>

          <div className="auth-features">
            <div className="auth-feature">
              <span className="auth-feature-icon">
                <Zap size={18} />
              </span>
              <div>
                <strong>AI-Powered</strong>
                <p>Smart suggestions and daily planning</p>
              </div>
            </div>
            <div className="auth-feature">
              <span className="auth-feature-icon">
                <Target size={18} />
              </span>
              <div>
                <strong>Goal Tracking</strong>
                <p>Visualize progress across categories</p>
              </div>
            </div>
            <div className="auth-feature">
              <span className="auth-feature-icon">
                <Shield size={18} />
              </span>
              <div>
                <strong>Secure & Private</strong>
                <p>Your data stays safe and encrypted</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ─── Right Form Panel ─── */}
      <div className="auth-form-panel">
        <button
          className="auth-theme-toggle"
          onClick={onToggleTheme}
          aria-label="Toggle colour theme"
        >
          {isDark ? <Sun size={19} /> : <Moon size={19} />}
        </button>

        <div className="auth-form-wrapper">
          <div className="auth-brand">
            <span>
              <Sparkles size={18} />
            </span>
            Planora
          </div>

          <h1>{mode === "login" ? "Welcome back" : "Create your account"}</h1>
          <p className="auth-subtitle">
            {mode === "login"
              ? "Sign in to keep your tasks in sync."
              : "Start organizing what matters most."}
          </p>

          <form onSubmit={submit}>
            <div className={`auth-collapse ${mode === "register" ? "auth-collapse-open" : ""}`}>
              <label>
                <span className="auth-label-row">
                  <User size={14} />
                  Name
                </span>
                <input
                  required={mode === "register"}
                  id="auth-name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Alex Johnson"
                />
              </label>
            </div>

            <label>
              <span className="auth-label-row">
                <Mail size={14} />
                Email address
              </span>
              <input
                required
                id="auth-email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
              />
            </label>

            <label>
              <span className="auth-label-row">
                <Lock size={14} />
                Password
              </span>
              <div className="auth-password-wrap">
                <input
                  required
                  id="auth-password"
                  minLength={mode === "login" ? 6 : 8}
                  type={showPassword ? "text" : "password"}
                  value={form.password}
                  onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                  }
                  placeholder={
                    mode === "login"
                      ? "Enter your password"
                      : "Create a strong password"
                  }
                />
                <button
                  type="button"
                  className="auth-eye-btn"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </label>

            {/* ─── Password Strength Checklist (register only) ─── */}
            <div className={`auth-collapse ${mode === "register" ? "auth-collapse-open auth-collapse-checklist" : ""}`}>
              <div className={`pw-checklist ${form.password.length > 0 ? "pw-checklist-active" : ""}`}>
                <div className="pw-strength-header">
                  <span className="pw-strength-label">Password strength</span>
                  <span
                    className="pw-strength-value"
                    style={{ color: strengthColor }}
                  >
                    {strengthLabel}
                  </span>
                </div>

                <div className="pw-strength-bar">
                  <div
                    className="pw-strength-fill"
                    style={{
                      width: `${strengthPercent}%`,
                      background: strengthColor,
                    }}
                  />
                </div>

                <ul className="pw-rules">
                  {passwordChecks.map((rule) => (
                    <li
                      key={rule.id}
                      className={`pw-rule ${rule.passed ? "pw-rule-pass" : ""}`}
                    >
                      {rule.passed ? (
                        <CheckCircle2 size={16} className="pw-icon-pass" />
                      ) : (
                        <Circle size={16} className="pw-icon-fail" />
                      )}
                      <span>{rule.label}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {error && <p className="auth-error">{error}</p>}

            <button
              className="primary auth-submit"
              disabled={loading || (mode === "register" && form.password.length > 0 && !allPassed)}
              id="auth-submit-btn"
            >
              {loading
                ? "Please wait…"
                : mode === "login"
                  ? "Sign in"
                  : "Create account"}
            </button>
          </form>

          <button
            className="guest-button"
            onClick={continueAsGuest}
            id="guest-btn"
          >
            Continue as guest
          </button>

          <p className="auth-switch">
            {mode === "login"
              ? "New to Planora?"
              : "Already have an account?"}{" "}
            <button
              id="auth-mode-toggle"
              onClick={() => {
                setMode(mode === "login" ? "register" : "login");
                setError("");
                setForm({ name: "", email: "", password: "" });
              }}
            >
              {mode === "login" ? "Create an account" : "Sign in"}
            </button>
          </p>
        </div>
      </div>
    </main>
  );
}
