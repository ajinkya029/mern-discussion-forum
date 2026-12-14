import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import api from "../api";
const categories = [
  "General",
  "Technology",
  "Career",
  "Learning",
  "Projects",
  "Help",
];
export default function NewDiscussion() {
  const [form, setForm] = useState({
      title: "",
      category: "General",
      body: "",
    }),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false),
    navigate = useNavigate();
  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const { data } = await api.post("/discussions", form);
      navigate(`/discussion/${data.discussion._id}`);
    } catch (err) {
      setError(err.response?.data?.message || "Could not publish discussion.");
    } finally {
      setBusy(false);
    }
  };
  return (
    <main className="narrow-page">
      <Link to="/" className="back-link">
        <ArrowLeft size={16} /> Back to discussions
      </Link>
      <div className="eyebrow">START SOMETHING GOOD</div>
      <h1>Start a discussion</h1>
      <p className="muted">
        A thoughtful question can lead to a great conversation.
      </p>
      {error && <div className="alert">{error}</div>}
      <form className="form compose-form" onSubmit={submit}>
        <label>
          Discussion title
          <input
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            maxLength="140"
            placeholder="What would you like to talk about?"
            required
          />
          <small>Keep it clear and specific.</small>
        </label>
        <label>
          Category
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          >
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <label>
          Your message
          <textarea
            rows="9"
            value={form.body}
            onChange={(e) => setForm({ ...form, body: e.target.value })}
            maxLength="10000"
            placeholder="Share some context, ask your question, or tell us what you've learned…"
            required
          />
        </label>
        <div className="form-actions">
          <Link to="/" className="btn btn-ghost">
            Cancel
          </Link>
          <button className="btn btn-primary" disabled={busy}>
            {busy ? "Publishing…" : "Publish discussion →"}
          </button>
        </div>
      </form>
    </main>
  );
}
