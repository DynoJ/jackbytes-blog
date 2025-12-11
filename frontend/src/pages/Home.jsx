import { useEffect, useState } from 'react';
import { getRecentPosts, getPostCount } from '../services/api';
import BlogCard from '../components/BlogCard';

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [postCount, setPostCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([
      getRecentPosts(3),
      getPostCount()
    ])
      .then(([postsData, countData]) => {
        setPosts(postsData);
        setPostCount(countData.count);
      })
      .catch(() => setError('Failed to load posts'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="max-w-[var(--max-width)] mx-auto py-20 px-[var(--container-padding)] text-center text-lg text-[var(--text-muted)]">Loading…</div>;
  if (error) return <div className="max-w-[var(--max-width)] mx-auto py-20 px-[var(--container-padding)] text-center text-lg text-[var(--rust)]">{error}</div>;

  return (
    <div className="max-w-[var(--max-width)] mx-auto px-[var(--container-padding)]">
      {/* Hero Section */}
      <section className="py-20 md:py-12">
        <div className="text-[0.85rem] font-semibold uppercase tracking-[0.15em] text-[var(--rust)] mb-4">
          Full-Stack Developer
        </div>
        <h1 className="text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold leading-tight mb-6 tracking-tight">
          Jack
        </h1>
        <p className="text-xl text-[var(--text-muted)] max-w-[650px] mb-12 leading-relaxed">
          Building web applications and documenting the journey. Writing about full-stack development, 
          infrastructure, and solving real problems with code.
        </p>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 md:gap-4 max-w-[600px] mt-12">
          <div className="flex flex-col gap-1">
            <div className="text-4xl md:text-[2rem] font-extrabold text-[var(--text-primary)] font-[var(--font-mono)] leading-none">
              3
            </div>
            <div className="text-xs text-[var(--text-muted)] uppercase tracking-wider font-semibold">
              Categories
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <div className="text-4xl md:text-[2rem] font-extrabold text-[var(--text-primary)] font-[var(--font-mono)] leading-none">
              {postCount}
            </div>
            <div className="text-xs text-[var(--text-muted)] uppercase tracking-wider font-semibold">
              Posts
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <div className="text-4xl md:text-[2rem] font-extrabold text-[var(--text-primary)] font-[var(--font-mono)] leading-none">
              2025
            </div>
            <div className="text-xs text-[var(--text-muted)] uppercase tracking-wider font-semibold">
              Launched
            </div>
          </div>
        </div>
      </section>

      {/* Section Header */}
      <div className="flex items-center gap-4 mt-20 md:mt-12 mb-12 md:mb-8 pb-4 border-b border-[var(--border)]">
        <h2 className="text-2xl font-bold tracking-tight m-0">
          Recent Posts
        </h2>
        <span className="text-sm text-[var(--text-muted)] font-medium">
          ({posts.length})
        </span>
      </div>

      {/* Posts List */}
      <div className="flex flex-col gap-6 mb-16 max-w-[700px]">
        {posts.map(post => (
          <BlogCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}
