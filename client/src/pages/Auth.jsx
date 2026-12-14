import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import api from "../api";
import { useAuth } from "../context/AuthContext";
export default function Auth({ mode }) {
  const isRegister = mode === "register",
    [form, setForm] = useState({ name: "", email: "", password: "" }),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  const { authenticate } = useAuth(),
    navigate = useNavigate();
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const { data } = await api.post(`/auth/${mode}`, form);
      authenticate(data);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong.");
    } finally {
      setBusy(false);
    }
  };
  return (
    <main className="auth-wrap">
      <div className="auth-card">
        <Link to="/" className="brand auth-brand">
          <span className="brand-mark">
            <MessageCircle size={19} />
          </span>{" "}
          forumly
        </Link>
        <div className="eyebrow">
          {isRegister ? "FIND YOUR PEOPLE" : "WELCOME BACK"}
        </div>
        <h1>
          {isRegister ? "Join the conversation." : "Good to see you again."}
        </h1>
        <p className="muted">
          {isRegister
            ? "Create an account and make your voice part of the community."
            : "Log in to pick up where the conversation left off."}
        </p>
        {error && <div className="alert">{error}</div>}
        <form onSubmit={submit} className="form">
          {isRegister && (
            <label>
              Your name
              <input
                name="name"
                value={form.name}
                onChange={change}
                placeholder="e.g. Alex Morgan"
                maxLength="50"
                required
              />
            </label>
          )}
          <label>
            Email address
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={change}
              placeholder="you@example.com"
              required
            />
          </label>
          <label>
            Password
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={change}
              placeholder="At least 8 characters"
              minLength="8"
              required
            />
          </label>
          <button className="btn btn-primary btn-full" disabled={busy}>
            {busy
              ? "Please wait…"
              : isRegister
                ? "Create account →"
                : "Log in →"}
          </button>
        </form>
        <div className="auth-switch">
          {isRegister ? "Already a member?" : "New to Forumly?"}{" "}
          <Link to={isRegister ? "/login" : "/register"}>
            {isRegister ? "Log in" : "Create an account"}
          </Link>
        </div>
      </div>
    </main>
  );
}
