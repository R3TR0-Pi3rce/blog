import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getUserProfile, getUserPosts } from "../api/usersApi";
import Loader from "../components/Loader";
import ErrorState from "../components/ErrorState";

export default function UserProfile() {
  const { username } = useParams();

  const [profile, setProfile] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    Promise.all([
      getUserProfile(username),
      getUserPosts(username),
    ])
      .then(([profileRes, postsRes]) => {
        setProfile(profileRes.data);
        setPosts(postsRes.data);
      })
      .catch(() => setError("User not found"))
      .finally(() => setLoading(false));
  }, [username]);

  if (loading) return <Loader text="Loading profile..." />;
  if (error) return <ErrorState message={error} />;

  return (
    <div style={{ maxWidth: "900px", margin: "40px auto", padding: "0 16px" }}>
      {/* PROFILE HEADER */}
      <div
        style={{
          background: "var(--card)",
          padding: "32px",
          borderRadius: "16px",
          marginBottom: "40px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.05)",
        }}
      >
        <div
          style={{
            width: "72px",
            height: "72px",
            borderRadius: "50%",
            background: "var(--primary)",
            color: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "1.8rem",
            fontWeight: "700",
            marginBottom: "16px",
          }}
        >
          {profile.username[0].toUpperCase()}
        </div>

        <h1>@{profile.username}</h1>

        <p style={{ color: "var(--muted)", marginTop: "6px" }}>
          Member since{" "}
          {new Date(profile.createdAt).toLocaleDateString()}
        </p>

        <p style={{ marginTop: "10px" }}>
          📝 {profile.postCount} posts
        </p>
      </div>

      {/* POSTS */}
      <h2 style={{ marginBottom: "20px" }}>
        Posts by {profile.username}
      </h2>

      {posts.length === 0 && (
        <p style={{ color: "var(--muted)" }}>
          This user hasn’t posted anything yet.
        </p>
      )}

      {posts.map((post) => (
        <article
          key={post.id}
          style={{
            background: "var(--card)",
            padding: "24px",
            borderRadius: "12px",
            marginBottom: "20px",
          }}
        >
          <h3>
            <Link
              to={`/posts/${post.id}`}
              style={{ color: "inherit", textDecoration: "none" }}
            >
              {post.title}
            </Link>
          </h3>

          <div
            dangerouslySetInnerHTML={{
              __html: post.content.slice(0, 200) + "...",
            }}
            style={{ marginTop: "10px" }}
          />

          <Link
            to={`/posts/${post.id}`}
            style={{
              display: "inline-block",
              marginTop: "12px",
              color: "var(--primary)",
              fontSize: "0.9rem",
            }}
          >
            Read more →
          </Link>
        </article>
      ))}
    </div>
  );
}
