import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { getPosts, deletePost, updatePost } from "../api/postsApi";
import { useAuth } from "../context/AuthContext";
import RichTextEditor from "../components/RichTextEditor";
import Loader from "../components/Loader";
import ErrorState from "../components/ErrorState";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [editingPostId, setEditingPostId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");

  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { user } = useAuth();

  useEffect(() => {
    getPosts()
      .then((res) => setPosts(res.data))
      .catch(() => setError("Failed to load posts. Please try again."))
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this post?")) return;
    await deletePost(id);
    setPosts((prev) => prev.filter((p) => p.id !== id));
  };

  const startEdit = (post) => {
    setEditingPostId(post.id);
    setEditTitle(post.title);
    setEditContent(post.content);
  };

  const cancelEdit = () => {
    setEditingPostId(null);
    setEditTitle("");
    setEditContent("");
  };

  const saveEdit = async (id) => {
    await updatePost(id, {
      title: editTitle,
      content: editContent,
    });

    setPosts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, title: editTitle, content: editContent } : p
      )
    );

    cancelEdit();
  };

  /* ---------- SEARCH LOGIC ---------- */
  const filteredPosts = useMemo(() => {
    if (!search.trim()) return posts;

    const q = search.toLowerCase();

    return posts.filter((p) => {
      const plainContent = p.content
        .replace(/<[^>]+>/g, "")
        .toLowerCase();

      return (
        p.title.toLowerCase().includes(q) ||
        plainContent.includes(q) ||
        p.authorUsername.toLowerCase().includes(q)
      );
    });
  }, [posts, search]);

  /* ---------- GUARD STATES ---------- */
  if (loading) return <Loader text="Loading posts..." />;
  if (error) return <ErrorState message={error} />;

  return (
    <div style={{ maxWidth: "900px", margin: "40px auto", padding: "0 16px" }}>
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>
        📝 Recent Posts
      </h1>

      {/* 🔍 SEARCH BAR */}
      <input
        placeholder="Search posts, authors, or content..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          marginBottom: "28px",
          background: "var(--card)",
        }}
      />

      {filteredPosts.length === 0 && (
        <p style={{ textAlign: "center", color: "var(--muted)" }}>
          {search ? "No matching posts found." : "No posts yet. Be the first to write ✨"}
        </p>
      )}

      {filteredPosts.map((post) => (
        <article
          key={post.id}
          className="page-fade"
          style={{
            background: "var(--card)",
            borderRadius: "var(--radius)",
            padding: "28px",
            marginBottom: "28px",
            boxShadow: "0 10px 25px rgba(0,0,0,0.05)",
          }}
        >
          {editingPostId === post.id ? (
            <>
              {/* ✏️ EDIT MODE */}
              <input
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                placeholder="Post title"
                style={{
                  width: "100%",
                  fontSize: "1.4rem",
                  fontWeight: "600",
                  marginBottom: "12px",
                }}
              />

              <RichTextEditor
                content={editContent}
                onChange={setEditContent}
              />

              <div style={{ display: "flex", gap: "10px", marginTop: "16px" }}>
                <button onClick={() => saveEdit(post.id)}>Save</button>
                <button className="secondary" onClick={cancelEdit}>
                  Cancel
                </button>
              </div>
            </>
          ) : (
            <>
              {/* 📖 READ MODE */}
              <h2 style={{ marginBottom: "6px" }}>
                <Link
                  to={`/posts/${post.id}`}
                  style={{ color: "inherit", textDecoration: "none" }}
                >
                  {post.title}
                </Link>
              </h2>

              <div
                style={{
                  color: "var(--muted)",
                  fontSize: "0.85rem",
                  marginBottom: "14px",
                }}
              >
                By{" "}
                <Link
                  to={`/users/${post.authorUsername}`}
                  style={{
                    color: "var(--primary)",
                    textDecoration: "none",
                    fontWeight: "500",
                  }}
                >
                  {post.authorUsername}
                </Link>{" "}
                · {new Date(post.createdAt).toLocaleDateString()}
              </div>

              <div
                dangerouslySetInnerHTML={{
                  __html: post.content.substring(0, 300) + "...",
                }}
                style={{ lineHeight: "1.7" }}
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

              {user && user.username === post.authorUsername && (
                <div
                  style={{
                    display: "flex",
                    gap: "12px",
                    marginTop: "20px",
                  }}
                >
                  <button onClick={() => startEdit(post)}>Edit</button>
                  <button
                    className="secondary"
                    onClick={() => handleDelete(post.id)}
                    style={{ color: "#b91c1c" }}
                  >
                    Delete
                  </button>
                </div>
              )}
            </>
          )}
        </article>
      ))}
    </div>
  );
}
