// frontend/src/pages/Home.jsx
import { useEffect, useState } from 'react';
import { getRecentPosts }  from '../services/api';
import BlogCard            from '../components/BlogCard';
import LoginModal from '../components/LoginModal';
import './Home.css';

export default function Home() {
  const [posts, setPosts]     = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState('');
  const [showLogin, setShowLogin] = useState(false);

  useEffect(() => {
    getRecentPosts(3)
      .then(setPosts)
      .catch(() => setError('Failed to load posts'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="page-wrap">Loading…</p>;
  if (error)   return <p className="page-wrap error">{error}</p>;

  return (
    <main className="page-wrap">
      <h1 className="heading">Recent Posts</h1>

      <div className="posts-list">
        {posts.map(p => <BlogCard key={p.id} post={p} />)}
      </div>
    </main>
  );
}
