import { useState, useEffect } from "react";
import { getPosts } from "./api/api";
import { Navbar } from "./components/Navbar";
import Home from "./pages/Home";
import { PostDetail } from "./pages/PostDetail";
import { About } from "./pages/About";
import { Footer } from "./components/Footer";
import PostBlog from "./pages/PostBlog";
import { PostCard } from "./components/PostCard";

export default function App() {
  const [posts, setPosts] = useState([]);
  const [currentPage, setCurrentPage] = useState("home");
  const [selectedPostSlug, setSelectedPostSlug] = useState(null);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    const data = await getPosts();
    setPosts(Array.isArray(data) ? data : []);
  };

  const handleSelectPost = (slug) => {
    setSelectedPostSlug(slug);
    setCurrentPage("post-detail");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNavigate = (page) => {
    setCurrentPage(page);
    if (page === "home") fetchPosts();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Navbar */}
      <Navbar onNavigate={handleNavigate} />

      {/* Main Content */}
      <main className="flex-grow">
        {currentPage === "home" && (
          <Home>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
              {posts.map((post) => (
                <PostCard
                  key={post.slug}
                  post={post}
                  onClick={handleSelectPost}
                />
              ))}
            </div>
          </Home>
        )}

        {currentPage === "post-detail" && selectedPostSlug && (
          <PostDetail
            slug={selectedPostSlug}
            onBack={() => handleNavigate("home")}
          />
        )}

        {currentPage === "about" && <About />}

        {currentPage === "post-blog" && <PostBlog />}
      </main>

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
