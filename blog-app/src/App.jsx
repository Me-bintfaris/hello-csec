import { useEffect, useState } from "react";
import { Routes, Route, NavLink, Link, useParams, useNavigate} from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <h2>My first Blog app</h2>

      <div className="links">
        <NavLink to="/" end>Posts</NavLink>
        <NavLink to="/new">New Post</NavLink>
        <NavLink to="/about">About</NavLink>
      </div>
    </nav>
  );
}

function PostList({ posts, loading, error, localPosts, deletePost  }) {
  if (loading) return <p>Loading posts...</p>;
  if (error) return <p className="error">{error}</p>;
  if (!posts.length) return <p>No posts found.</p>;

  return (
    <section>
      <h1>Blog Posts</h1>

      {posts.map(post => (
        <article className="card" key={post.id}>
          <h2>{post.title}</h2>

          <p>
            {post.body.length > 120
              ? post.body.slice(0, 120) + "..."
              : post.body}
          </p>

          <Link to={`/posts/${post.id}`}>
            {post.body.length > 120 ? "Read more →" : "View post →"}
          </Link>
          {localPosts.some(p => p.id === post.id) && (
  <button
    onClick={() => {
      if (window.confirm("Delete this post?")) {
        deletePost(post.id);
      }
    }}
  >
    Delete
  </button>
)}
        </article>
      ))}
    </section>
  );
}

function PostDetail({ posts, loading, error }) {
  const { id } = useParams();

  if (loading) return <p>Loading post...</p>;
  if (error) return <p className="error">{error}</p>;

  const post = posts.find(p => String(p.id) === id);

  if (!post) {
    return (
      <section>
        <h1>Post not found</h1>
        <Link to="/">Back to posts</Link>
      </section>
    );
  }

  return (
    <article className="card">
      <h1>{post.title}</h1>
      <p>{post.body}</p>
      <Link to="/">← Back to posts</Link>
    </article>
  );
}

function NewPost({ addPost }) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    const newErrors = {};

    if (!title.trim()) {
      newErrors.title = "Title is required.";
    }

    if (!body.trim()) {
      newErrors.body = "Content is required.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    addPost({
      id: crypto.randomUUID(),
      title: title.trim(),
      body: body.trim()
    });

    navigate("/");
  }

  return (
    <section className="card">
      <h1>Create a Post</h1>

      <form onSubmit={handleSubmit} noValidate>
        <label htmlFor="title">Title</label>
        <input
          id="title"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />
        {errors.title && <p className="error">{errors.title}</p>}

        <label htmlFor="body">Content</label>
        <textarea
          id="body"
          rows="6"
          value={body}
          onChange={e => setBody(e.target.value)}
        />
        {errors.body && <p className="error">{errors.body}</p>}

        <button type="submit">Publish Post</button>
      </form>
    </section>
  );
}

function About() {
  return (
    <section className="card">
      <h1>About</h1>
      <p>This blog was built with React and React Ro.</p>
    </section>
  );
}

function NotFound() {
  return (
    <section>
      <h1>404 — Page Not Found</h1>
      <Link to="/">Go home</Link>
    </section>
  );
}

export default function App() {
  
  const [apiPosts, setApiPosts] = useState([]);
  const [localPosts, setLocalPosts] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("blogPosts")) || [];
    } catch {
      return [];
    }
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchPosts() {
      try {setLoading(true);
        const response = await fetch(
          "https://dummyjson.com/posts",
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Could not load posts.");
        }

        const data = await response.json();
        setApiPosts(data.posts);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchPosts();
    return () => controller.abort();
  }, []);

  function addPost(post) {
    const updated = [post, ...localPosts];
    setLocalPosts(updated);
    localStorage.setItem("blogPosts", JSON.stringify(updated));
  }
function deletePost(id) {
  const updated = localPosts.filter(post => post.id !== id);

  setLocalPosts(updated);
  localStorage.setItem("blogPosts", JSON.stringify(updated));
}
  const posts = [...localPosts, ...apiPosts];

  return (
    <>
      <Navbar />

      <main>
        <Routes>
          <Route path="/posts/:id" element={<PostDetail posts={posts} loading={loading} error={error}/>} />
          <Route path="/new" element={<NewPost addPost={addPost} />}/>
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
          <Route path="/" element={
   <PostList posts={posts} loading={loading} error={error} localPosts={localPosts} deletePost={deletePost}/>
  }
/>
        </Routes>
      </main>
    </>
  );
}