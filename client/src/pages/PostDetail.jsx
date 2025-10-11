import { useState, useEffect } from "react";
import { getPost, createComment } from "../api/api";

export function PostDetail({ slug, onBack }) {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [commentForm, setCommentForm] = useState({ name: '', email: '', content: '' });
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchPost();
  }, [slug]);

  const fetchPost = async () => {
    setLoading(true);
    try {
      const data = await getPost(slug);
      setPost(data);
    } catch {
      setPost(null);
    } finally {
      setLoading(false);
    }
  };

  const handleCommentSubmit = async () => {
    if (!commentForm.name || !commentForm.email || !commentForm.content) {
      setMessage('error');
      return;
    }
    setSubmitting(true);
    try {
      await createComment({ ...commentForm, post: post.id });
      setMessage('success');
      setCommentForm({ name: '', email: '', content: '' });
      fetchPost(); // Refresh comments
    } catch {
      setMessage('error');
    } finally {
      setSubmitting(false);
      setTimeout(() => setMessage(''), 5000);
    }
  };

  const formatDate = (dateString) =>
    new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    console.log(formatDate)

  if (loading) return <div className="text-center py-20">Loading...</div>;
  if (!post) return <div className="text-center py-20">Post not found<button onClick={onBack}>Back</button></div>;

  return (
    <article className="max-w-4xl mx-auto p-6 bg-white rounded-xl mt-8">
      <button onClick={onBack} className="text-orange-600 font-semibold mb-4">← Back to posts</button>
      <h1 className="text-3xl font-bold mb-2">{post.title}</h1>
      <p className="text-gray-600 mb-4">{post.excerpt}</p>
      <div className="mb-8">{post.content}</div>

      <h2 className="text-2xl font-bold mb-4">Comments ({post.comments?.length || 0})</h2>
      {post.comments?.map((c) => (
        <div key={c.id} className="mb-4 p-4 bg-gray-100 rounded">{c.name}: {c.content}</div>
      ))}

      <h3 className="text-xl font-bold mb-2">Leave a Comment</h3>
      <input placeholder="Name" value={commentForm.name} onChange={e => setCommentForm({...commentForm, name: e.target.value})} className="w-full mb-2 p-2 border"/>
      <input placeholder="Email" value={commentForm.email} onChange={e => setCommentForm({...commentForm, email: e.target.value})} className="w-full mb-2 p-2 border"/>
      <textarea placeholder="Comment" value={commentForm.content} onChange={e => setCommentForm({...commentForm, content: e.target.value})} className="w-full mb-2 p-2 border"/>
      <button onClick={handleCommentSubmit} disabled={submitting} className="bg-orange-600 text-white px-4 py-2 rounded">
        {submitting ? "Submitting..." : "Submit Comment"}
      </button>
      {message && <p className={message === 'success' ? 'text-green-600' : 'text-red-600'}>{message}</p>}
    </article>
  );
}
