import { Link } from "react-router-dom";
import { MessageSquare, Heart, Clock } from "lucide-react";
export default function DiscussionCard({ item, user }) {
  const date = new Date(item.createdAt).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
  });
  return (
    <article className="discussion-card">
      <div className="card-top">
        <span className={`category category-${item.category.toLowerCase()}`}>
          {item.category}
        </span>
        <span className="muted date">
          <Clock size={13} />
          {date}
        </span>
      </div>
      <Link to={`/discussion/${item._id}`} className="discussion-title">
        {item.title}
      </Link>
      <p className="excerpt">{item.body}</p>
      <div className="card-bottom">
        <div className="author">
          <span className="avatar avatar-sm">
            {item.author?.name?.[0]?.toUpperCase() || "U"}
          </span>
          <span>{item.author?.name || "Community member"}</span>
        </div>
        <div className="card-stats">
          <span>
            <MessageSquare size={15} />
            {item.comments?.length || 0}
          </span>
          <span>
            <Heart size={15} />
            {item.likes?.length || 0}
          </span>
        </div>
      </div>
    </article>
  );
}
