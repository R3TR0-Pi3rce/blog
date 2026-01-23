import { useEffect, useMemo, useState } from "react";
import { getPosts, deletePost, updatePost } from "../api/postsApi";
import RichTextEditor from "../components/RichTextEditor";
import Loader from "../components/Loader";
import ErrorState from "../components/ErrorState";
import PostCard from "../components/PostCard";
import { Search } from "lucide-react";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [editingPostId, setEditingPostId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");

  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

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
    <div className="home-container">
      <header className="home-header">
        <h1>Recent Posts</h1>
        <div className="search-bar">
          <Search size={20} />
          <input
            placeholder="Search posts, authors, or content..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </header>

      {filteredPosts.length === 0 && (
        <div className="empty-state">
          <h2>
            {search ? "No matching posts found." : "No posts yet. Be the first to write ✨"}
          </h2>
          <p>
            {search
              ? "Try a different search term to find what you're looking for."
              : "Click the 'Write' button in the navigation to share your thoughts."}
          </p>
        </div>
      )}

      <div className="posts-grid">
        {filteredPosts.map((post) =>
          editingPostId === post.id ? (
            <div
              key={post.id}
              className="edit-form"
            >
              {/* ✏️ EDIT MODE */}
              <input
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                placeholder="Post title"
                className="edit-form-title"
              />

              <RichTextEditor
                content={editContent}
                onChange={setEditContent}
              />

              <div className="edit-form-actions">
                <button onClick={() => saveEdit(post.id)}>Save</button>
                <button className="secondary" onClick={cancelEdit}>
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <PostCard
              key={post.id}
              post={post}
              onEdit={startEdit}
              onDelete={handleDelete}
            />
          )
        )}
      </div>
    </div>
  );
}

