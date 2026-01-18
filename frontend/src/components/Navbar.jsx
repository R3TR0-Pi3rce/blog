import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const initial =
    user?.username?.charAt(0)?.toUpperCase() ?? "👤";

  return (
    <nav
      style={{
        background: "var(--card)",
        borderBottom: "1px solid var(--border)",
        padding: "14px 24px",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {/* Logo */}
        <Link to="/" style={{ fontWeight: "700", fontSize: "1.2rem" }}>
          ✒️ MyBlog
        </Link>

        {/* Right side */}
        <div style={{ display: "flex", gap: "14px", alignItems: "center" }}>
          {/* 🌙 Theme toggle */}
          <button className="secondary" onClick={toggleTheme}>
            {theme === "light" ? "Dark" : "Light"}
          </button>

          {/* ✍️ Write (only when logged in) */}
          {user && <Link to="/create">Write</Link>}

          {/* 👤 Profile / Auth */}
          {!user ? (
            <div style={{ display: "flex", gap: "10px" }}>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </div>
          ) : (
            <>
              <Link
                to={`/users/${user.username}`}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "6px 10px",
                  borderRadius: "999px",
                  background: "var(--bg)",
                  border: "1px solid var(--border)",
                  fontSize: "0.9rem",
                  fontWeight: "500",
                }}
              >
                <div
                  style={{
                    width: "28px",
                    height: "28px",
                    borderRadius: "50%",
                    background: "var(--primary)",
                    color: "white",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "0.8rem",
                    fontWeight: "600",
                  }}
                >
                  {initial}
                </div>
                {user.username}
              </Link>

              <button className="secondary" onClick={logout}>
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
