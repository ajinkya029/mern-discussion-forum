import { useEffect, useState } from "react";
import { Search, Users, MessageCircle, TrendingUp, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import api from "../api";
import { useAuth } from "../context/AuthContext";
import DiscussionCard from "../components/DiscussionCard";
const categories = [
  "All",
  "General",
  "Technology",
  "Career",
  "Learning",
  "Projects",
  "Help",
];
export default function Home() {
  const [items, setItems] = useState([]),
    [category, setCategory] = useState("All"),
    [q, setQ] = useState(""),
    [loading, setLoading] = useState(true),
    [error, setError] = useState("");
  const { user } = useAuth();
  useEffect(() => {
    setLoading(true);
    setError("");
    api
      .get("/discussions", { params: { category, q } })
      .then(({ data }) => setItems(data.discussions))
      .catch((err) =>
        setError(
          err.response?.data?.message ||
            "Could not load discussions. Is the API running?",
        ),
      )
      .finally(() => setLoading(false));
  }, [category, q]);
  return (
    <main className="page">
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="live-dot" /> YOUR COMMUNITY, YOUR CONVERSATION
          </div>
          <h1>
            Good ideas start
            <br />
            <span>with a discussion.</span>
          </h1>
          <p>
            Ask questions, share what you're learning, and connect with people
            who love building things.
          </p>
          <div className="hero-actions">
            {user ? (
              <Link to="/new" className="btn btn-primary">
                <Plus size={17} /> Start a discussion
              </Link>
            ) : (
              <Link to="/register" className="btn btn-primary">
                Join the conversation <span>→</span>
              </Link>
            )}
            <a href="#discussions" className="text-link">
              Explore topics <span>↓</span>
            </a>
          </div>
        </div>
        <div className="hero-art">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-bubble bubble-main">
            <MessageCircle size={43} />
            <span>Let's talk.</span>
          </div>
          <div className="float-chip chip-one">✦ Ideas</div>
          <div className="float-chip chip-two">♡ Community</div>
          <div className="float-chip chip-three">↗ Grow together</div>
        </div>
      </section>
      <section className="stats-strip">
        <div>
          <Users />
          <strong>Open community</strong>
          <span>Everyone has a voice</span>
        </div>
        <div>
          <MessageCircle />
          <strong>Real conversations</strong>
          <span>Learn from each other</span>
        </div>
        <div>
          <TrendingUp />
          <strong>Keep growing</strong>
          <span>One question at a time</span>
        </div>
      </section>
      <section id="discussions" className="feed-section">
        <div className="section-heading">
          <div>
            <div className="eyebrow">THE COMMUNITY FEED</div>
            <h2>Explore discussions</h2>
            <p className="muted">Find a conversation worth joining.</p>
          </div>
          {user && (
            <Link to="/new" className="btn btn-outline">
              <Plus size={16} /> New topic
            </Link>
          )}
        </div>
        <div className="feed-tools">
          <div className="tabs">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={category === c ? "tab active" : "tab"}
              >
                {c}
              </button>
            ))}
          </div>
          <label className="search-box">
            <Search size={17} />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search discussions…"
            />
          </label>
        </div>
        {error && <div className="alert">{error}</div>}
        {loading ? (
          <div className="loading">Finding conversations…</div>
        ) : items.length ? (
          <div className="discussion-grid">
            {items.map((item) => (
              <DiscussionCard key={item._id} item={item} user={user} />
            ))}
          </div>
        ) : (
          <div className="empty">
            <MessageCircle size={30} />
            <h3>No discussions found</h3>
            <p>Try another category or start a new conversation.</p>
            {user && (
              <Link to="/new" className="btn btn-primary">
                Create discussion
              </Link>
            )}
          </div>
        )}
      </section>
    </main>
  );
}
