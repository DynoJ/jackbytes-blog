import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getCategoryPosts } from '../services/api';
import BlogCard from '../components/BlogCard';

export default function Category() {
  const { slug } = useParams();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getCategoryPosts(slug)
      .then(setPosts)
      .catch(() => setError('Failed to load category'))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <div className="flex items-center justify-center min-h-screen text-[var(--text-muted)]">Loading...</div>;
  if (error) return <div className="flex items-center justify-center min-h-screen text-[var(--rust)]">{error}</div>;

  const categoryName = slug.charAt(0).toUpperCase() + slug.slice(1);

  return (
    <div className="max-w-[var(--max-width)] mx-auto py-16 px-[var(--container-padding)]">
      {/* Back button */}
      <Link 
        to="/categories" 
        className="inline-flex items-center gap-2 text-[var(--text-muted)] mb-8 
                   hover:text-[var(--text-primary)] transition-colors duration-200"
      >
        ← Back to categories
      </Link>

      {/* Header */}
      <header className="mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight text-[var(--text-primary)]">
          {categoryName}
        </h1>
        <p className="text-[var(--text-muted)] font-medium">
          {posts.length} {posts.length === 1 ? 'post' : 'posts'}
        </p>
      </header>

      {/* Posts grid */}
      {posts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map(post => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-[var(--text-muted)] text-lg">No posts in this category yet.</p>
        </div>
      )}
    </div>
  );
}
