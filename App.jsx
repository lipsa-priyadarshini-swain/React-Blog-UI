import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/posts.json")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to load posts");
        }
        return response.json();
      })
      .then((data) => {
        setPosts(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setLoading(false);
      });
  }, []);

  const categories = [
    "All",
    ...new Set(posts.map((post) => post.category))
  ];

  const filteredPosts = posts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(search.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || post.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="app">
      <header className="navbar">
        <div className="logo">BlogSpace<span>.</span></div>

        <nav>
          <a href="#home">Home</a>
          <a href="#blogs">Blogs</a>
          <a href="#about">About</a>
        </nav>

        <a className="nav-button" href="#blogs">
          Explore Blogs
        </a>
      </header>

      <section className="hero" id="home">
        <p className="tagline">WELCOME TO BLOGSPACE</p>

        <h1>
          Ideas that inspire.
          <br />
          Stories that <span>connect.</span>
        </h1>

        <p className="hero-text">
          Explore interesting stories, technology,
          education and lifestyle articles.
        </p>

        <a href="#blogs" className="hero-button">
          Discover Articles →
        </a>
      </section>

      <main className="blog-section" id="blogs">
        <div className="section-heading">
          <div>
            <p className="tagline">OUR LATEST STORIES</p>
            <h2>Explore Our Blogs</h2>
          </div>

          <p className="post-count">
            {filteredPosts.length} Articles
          </p>
        </div>

        <div className="filters">
          <input
            type="text"
            placeholder="Search articles..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item === "All" ? "All Categories" : item}
              </option>
            ))}
          </select>
        </div>

        {loading ? (
          <p className="message">Loading articles...</p>
        ) : filteredPosts.length === 0 ? (
          <p className="message">
            No articles found. Try another search!
          </p>
        ) : (
          <div className="blog-grid">
            {filteredPosts.map((post) => (
              <article className="blog-card" key={post.id}>
                <img
                  src={post.image}
                  alt={post.title}
                />

                <div className="card-content">
                  <span className="category">
                    {post.category}
                  </span>

                  <h3>{post.title}</h3>

                  <p>{post.excerpt}</p>

                  <div className="card-footer">
                    <span>By {post.author}</span>
                    <span>{post.date}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>

      <section className="about" id="about">
        <h2>About BlogSpace</h2>
        <p>
          A place to discover ideas, learn new things
          and explore inspiring stories.
        </p>
      </section>

      <footer>
        <p>© 2026 BlogSpace. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;