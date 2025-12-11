// src/pages/Post.jsx
import { useParams, Link } from 'react-router-dom';
import { useEffect, useState, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import './Post.css';
import { getPostById } from '../services/api';

export default function Post() {
  const { id }                = useParams();
  const [post, setPost]       = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState('');
  const titleRef              = useRef(null);

  // toggle for showing font controls
  const [showControls, setShowControls] = useState(false);
  const toggleControls = () => setShowControls(v => !v);

  // body-font controls
  const [bodyFont, setBodyFont] = useState(12);
  const incFont = () => setBodyFont(f => Math.min(f + 2, 36));
  const decFont = () => setBodyFont(f => Math.max(f - 2, 12));

  // fetch post
  useEffect(() => {
    getPostById(id)
      .then(setPost)
      .catch(() => setError('Post not found'))
      .finally(() => setLoading(false));
  }, [id]);

  // shrink header so it never exceeds 25% of card height (but ≥24px)
  useEffect(() => {
    if (!post || !titleRef.current) return;
    const header = titleRef.current;
    const card   = header.closest('.paper');

    function shrinkToFit() {
      const maxH = card.clientHeight * 0.25;
      let fs = 60;
      header.style.fontSize = fs + 'px';
      while (header.offsetHeight > maxH && fs > 24) {
        fs -= 1;
        header.style.fontSize = fs + 'px';
      }
    }

    shrinkToFit();
    window.addEventListener('resize', shrinkToFit);
    return () => window.removeEventListener('resize', shrinkToFit);
  }, [post]);

  if (loading) return <p className="p-4">Loading…</p>;
  if (error)   return <p className="p-4 text-red-500">{error}</p>;

  const niceDate  = new Date(post.publishDate).toLocaleDateString();
  const prettyCat = post.category[0].toUpperCase() + post.category.slice(1);

  return (
    <main className="post-page">
      <article className="paper">
        <header className="paper__header">
          <h1 ref={titleRef} className="paper__title">
            {post.title}
          </h1>

          <div className="paper__meta-wrap">
            <p className="paper__meta">
              {niceDate} · {prettyCat}
            </p>
            <button
              className="toggle-controls"
              onClick={toggleControls}
              aria-label="Toggle text size controls"
            >🔍</button>
          </div>

          {showControls && (
            <div className="font-controls">
              <button onClick={decFont} aria-label="Smaller text">A‒</button>
              <span>{bodyFont}px</span>
              <button onClick={incFont} aria-label="Larger text">A+</button>
            </div>
          )}
        </header>

        {/* Render any HTML embeds (e.g. <video>), plus markdown links via GFM */}
        <section
          className="paper__content"
          style={{ fontSize: `${bodyFont}px` }}
        >
         <div className="post-content">
          <ReactMarkdown
            children={post.content}
            remarkPlugins={[remarkGfm]}
            rehypePlugins={[rehypeRaw]}
          />
         </div>
        </section>
      </article>

      <nav className="post-nav-footer">
        <Link to="/" className="post-nav-footer__link">
          ← Back home
        </Link>
      </nav>
    </main>
  );
}
