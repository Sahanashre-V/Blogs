export function PostCard({ post, onClick }) {
  const formatDate = (dateString) =>
    new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

  return (
    <div
      onClick={() => onClick(post.slug)}
      className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-2xl transition cursor-pointer transform hover:-translate-y-1"
    >
      {post.image && (
        <div className="h-48 overflow-hidden bg-gray-200">
          <img
            src={`http://localhost:8000${post.image}`}
            alt={post.title}
            className="w-full h-full object-cover"
          />
        </div>
      )}
      <div className="p-6">
        <div className="flex items-center text-sm text-gray-500 mb-3">
          <span>{formatDate(post.created_at)}</span>
          {post.category_name && (
            <>
              <span className="mx-2">•</span>
              <span className="text-orange-600 font-medium">{post.category_name}</span>
            </>
          )}
        </div>
        <h2 className="text-xl font-bold text-gray-800 mb-3">{post.title}</h2>
        <p className="text-gray-600 mb-4">{post.excerpt}</p>
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <span className="text-sm text-gray-500">By {post.author_name}</span>
          <span className="text-orange-600 font-semibold text-sm">Read More →</span>
        </div>
      </div>
    </div>
  );
}
