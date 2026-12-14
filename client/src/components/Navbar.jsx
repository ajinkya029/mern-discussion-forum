import { Link, NavLink } from "react-router-dom";
import { MessageCircle, Plus, LogOut, UserRound } from "lucide-react";
import { useAuth } from "../context/AuthContext";
export default function Navbar() {
  const { user, logout } = useAuth();
  return (
    <header className="topbar">
      <div className="nav-inner">
        <Link to="/" className="brand">
          <span className="brand-mark">
            <MessageCircle size={19} />
          </span>{" "}
          forumly
        </Link>
        <nav>
          <NavLink to="/" end>
            Explore
          </NavLink>
          {user && (
            <NavLink to="/new">
              <Plus size={15} /> New discussion
            </NavLink>
          )}
        </nav>
        <div className="nav-user">
          {user ? (
            <>
              <span className="avatar">{user.name[0].toUpperCase()}</span>
              <span className="user-name">{user.name.split(" ")[0]}</span>
              <button className="icon-btn" title="Log out" onClick={logout}>
                <LogOut size={17} />
              </button>
            </>
          ) : (
            <>
              <Link className="login-link" to="/login">
                Log in
              </Link>
              <Link className="btn btn-primary btn-small" to="/register">
                Join community
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
