import { useParams, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getCategoryPosts } from '../services/api';
import BlogCard from '../components/BlogCard';
import './Category.css';

export default function Category() {
  const { slug } = useParams();
  const [posts, setPosts]       = useState([]);
  const [loading, setLoading]   = useState(true);
  const [page, setPage]         = useState(1);
  const pageSize                = 3;

  useEffect(() => {
    setLoading(true);
    setPage(1);
    getCategoryPosts(slug)
      .then(data => setPosts(data))
      .finally(() => setLoading(false));
  }, [slug]);

  const totalPages     = Math.ceil(posts.length / pageSize);
  const paginated      = posts.slice((page - 1) * pageSize, page * pageSize);

  return (
    <main className="category">
      <header className="category__header">
        <Link to="/categories" className="category__back">
          ←
        </Link>
        <h1 className="category__title">
          {slug.charAt(0).toUpperCase() + slug.slice(1)}
        </h1>
      </header>

      {loading ? (
        <p className="category__loading">Loading…</p>
      ) : paginated.length ? (
        <>
          <div className="category__grid">
            {paginated.map(p => <BlogCard key={p.id} post={p} />)}
          </div>

          {totalPages > 1 && (
            <nav className="category__pager">
              <button
                className="pager__btn"
                onClick={() => setPage(p => Math.max(p - 1, 1))}
                disabled={page === 1}
                aria-label="Previous page"
              >
                ‹
              </button>
              <span className="pager__info">
                {page}/{totalPages}
              </span>
              <button
                className="pager__btn"
                onClick={() => setPage(p => Math.min(p + 1, totalPages))}
                disabled={page === totalPages}
                aria-label="Next page"
              >
                ›
              </button>
            </nav>
          )}
        </>
      ) : (
        <p className="category__empty">No posts in this category yet.</p>
      )}
    </main>
  );
}