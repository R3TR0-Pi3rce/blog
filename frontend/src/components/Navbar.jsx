import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import { Sun, Moon, LogOut, User as UserIcon, PenSquare } from "lucide-react";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const initial = user?.username?.charAt(0)?.toUpperCase() ?? <UserIcon size={16} />;

  return (
    <header className="navbar-container">
      <nav className="navbar">
        {/* Logo */}
        <Link to="/" className="navbar-logo">
          ✒️ Quill
        </Link>

        {/* Right side */}
        <div className="navbar-right">
          {/* Write (only when logged in) */}
          {user && (
            <NavLink to="/create" className="navbar-link">
              <PenSquare size={18} />
              <span>Write</span>
            </NavLink>
          )}

          {/* 🌙 Theme toggle */}
          <button onClick={toggleTheme} className="navbar-icon-button" aria-label="Toggle theme">
            {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
          </button>

          {/* 👤 Profile / Auth */}
          {!user ? (
            <div className="navbar-auth-links">
              <NavLink to="/login" className="navbar-link">
                Login
              </NavLink>
              <NavLink to="/register" className="navbar-button-link">
                Register
              </NavLink>
            </div>
          ) : (
            <div className="navbar-user-section">
              <NavLink to={`/users/${user.username}`} className="navbar-profile-link">
                <div className="navbar-avatar">{initial}</div>
                <span>{user.username}</span>
              </NavLink>
              <button onClick={logout} className="navbar-icon-button" aria-label="Logout">
                <LogOut size={20} />
              </button>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}

