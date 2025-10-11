import { useState, useEffect } from "react";
import { getPosts } from "../api/api";
import { PostCard } from "../components/PostCard";
import { PostDetail } from "./PostDetail";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [selectedSlug, setSelectedSlug] = useState(null);

  useEffect(() => {
    const fetch = async () => {
      const data = await getPosts();
      setPosts(data);
    };
    fetch();
  }, []);

  if (selectedSlug) {
    return <PostDetail slug={selectedSlug} onBack={() => setSelectedSlug(null)} />;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {posts.map(post => (
        <PostCard key={post.id} post={post} onClick={setSelectedSlug} />
      ))}
    </div>
  );
}
