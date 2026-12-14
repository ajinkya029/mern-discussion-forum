import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Heart, MessageSquare, Trash2 } from "lucide-react";
import api from "../api";
import { useAuth } from "../context/AuthContext";
export default function Discussion() {
  const { id } = useParams(),
    [item, setItem] = useState(null),
    [comment, setComment] = useState(""),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  const { user } = useAuth(),
    navigate = useNavigate();
  const load = () =>
    api
      .get(`/discussions/${id}`)
      .then(({ data }) => setItem(data.discussion))
      .catch((err) =>
        setError(err.response?.data?.message || "Could not load discussion."),
      );
  useEffect(() => {
    load();
  }, [id]);
  const like = async () => {
    try {
      await api.post(`/discussions/${id}/like`);
      load();
    } catch (err) {
      setError(err.response?.data?.message || "Please log in to like.");
    }
  };
  const addComment = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      await api.post(`/discussions/${id}/comments`, { body: comment });
      setComment("");
      load();
    } catch (err) {
      setError(err.response?.data?.message || "Could not add comment.");
    } finally {
      setBusy(false);
    }
  };
  const remove = async () => {
    if (!confirm("Delete this discussion?")) return;
    try {
      await api.delete(`/discussions/${id}`);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Could not delete discussion.");
    }
  };
  const removeComment = async (commentId) => {
    try {
      await api.delete(`/discussions/${id}/comments/${commentId}`);
      load();
    } catch (err) {
      setError(err.response?.data?.message || "Could not delete comment.");
    }
  };
  if (!item)
    return (
      <main className="narrow-page">
        {error ? (
          <div className="alert">{error}</div>
        ) : (
          <div className="loading">Loading discussion…</div>
        )}
        <Link to="/" className="back-link">
          ← Back
        </Link>
      </main>
    );
  const liked = item.likes?.some(
    (likeId) => String(likeId) === String(user?._id),
  );
  return (
    <main className="narrow-page">
      <Link to="/" className="back-link">
        <ArrowLeft size={16} /> All discussions
      </Link>
      {error && <div className="alert">{error}</div>}
      <article className="detail-card">
        <div className="card-top">
          <span className="category">{item.category}</span>
          <span className="muted">
            {new Date(item.createdAt).toLocaleString()}
          </span>
        </div>
        <h1>{item.title}</h1>
        <div className="author detail-author">
          <span className="avatar">
            {item.author?.name?.[0]?.toUpperCase()}
          </span>
          <div>
            <strong>{item.author?.name}</strong>
            <small className="muted">Started this discussion</small>
          </div>
        </div>
        <p className="detail-body">{item.body}</p>
        <div className="detail-actions">
          <button
            onClick={like}
            className={liked ? "action-btn liked" : "action-btn"}
          >
            <Heart size={17} fill={liked ? "currentColor" : "none"} />{" "}
            {item.likes?.length || 0} likes
          </button>
          <span className="action-btn">
            <MessageSquare size={17} /> {item.comments?.length || 0} replies
          </span>
          {user && String(item.author?._id) === String(user._id) && (
            <button onClick={remove} className="action-btn delete-action">
              <Trash2 size={16} /> Delete
            </button>
          )}
        </div>
      </article>
      <section className="comments-section">
        <h2>
          Conversation <span>{item.comments?.length || 0}</span>
        </h2>
        {user ? (
          <form onSubmit={addComment} className="comment-form">
            <textarea
              rows="3"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Add something helpful to the conversation…"
              required
            />
            <button
              className="btn btn-primary"
              disabled={busy || !comment.trim()}
            >
              {busy ? "Posting…" : "Post reply"}
            </button>
          </form>
        ) : (
          <div className="login-prompt">
            {" "}
            <Link to="/login">Log in</Link> to join the conversation.
          </div>
        )}
        <div className="comment-list">
          {item.comments?.map((c) => (
            <article className="comment" key={c._id}>
              <span className="avatar avatar-sm">
                {c.author?.name?.[0]?.toUpperCase()}
              </span>
              <div className="comment-content">
                <div className="comment-meta">
                  <strong>{c.author?.name}</strong>
                  <small className="muted">
                    {new Date(c.createdAt).toLocaleString()}
                  </small>
                  {user && String(c.author?._id) === String(user._id) && (
                    <button
                      className="tiny-delete"
                      onClick={() => removeComment(c._id)}
                      title="Delete reply"
                    >
                      <Trash2 size={14} />
                    </button>
                  )}
                </div>
                <p>{c.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
