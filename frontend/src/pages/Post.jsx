// src/pages/Post.jsx
import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getPostById } from '../services/api';
import MarkdownIt from "markdown-it";

const mdParser = new MarkdownIt({
  html: true,  // Allow HTML tags (for videos, embeds)
  linkify: true,
  breaks: true
});

export default function Post() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getPostById(id)
      .then(setPost)
      .catch(() => setError('Post not found'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="max-w-[800px] mx-auto py-20 px-[var(--container-padding)] text-center text-lg text-[var(--text-muted)]">Loading post...</div>;
  if (error) return <div className="max-w-[800px] mx-auto py-20 px-[var(--container-padding)] text-center text-lg text-[var(--rust)]">{error}</div>;
  if (!post) return null;

  // Format date
  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString;
    return date.toISOString().split('T')[0];
  };

  // Estimate reading time
  const estimateReadTime = (content) => {
    if (!content) return '1 min';
    const words = content.trim().split(/\s+/).length;
    const minutes = Math.ceil(words / 200);
    return `${minutes} min read`;
  };

  // Capitalize category
  const prettyCat = post.category 
    ? post.category.charAt(0).toUpperCase() + post.category.slice(1)
    : 'Uncategorized';

  return (
    <div className="max-w-[800px] mx-auto py-8 px-[var(--container-padding)] pb-16 md:py-6 md:pb-12">
      {/* Back button */}
      <Link 
        to="/" 
        className="inline-block text-[var(--text-muted)] text-sm font-medium mb-8 
                   transition-colors duration-200 hover:text-[var(--rust)]"
      >
        ← Back to home
      </Link>

      {/* Article header */}
      <header className="text-center mb-12 pb-8 border-b border-[var(--border)]">
        <span className="inline-block py-2 px-5 bg-[rgba(212,129,107,0.1)] border border-[rgba(212,129,107,0.3)] 
                       text-[var(--rust)] uppercase tracking-wider font-semibold text-xs mb-6">
          {prettyCat}
        </span>
        <h1 className="text-[clamp(2rem,5vw,3rem)] md:text-[1.8rem] font-extrabold leading-tight mb-6 tracking-tight">
          {post.title}
        </h1>
        <div className="flex flex-col md:flex-row justify-center items-center gap-4 md:gap-2 
                      text-[var(--text-muted)] text-sm font-[var(--font-mono)]">
          <span>📅 {formatDate(post.publishDate)}</span>
          <span className="hidden md:inline">•</span>
          <span>⏱️ {estimateReadTime(post.content)}</span>
        </div>
      </header>

      {/* Article content */}
      <article className="bg-[var(--bg-card)] border border-[var(--border)] rounded-lg p-12 md:p-8 
                        leading-relaxed mb-12
                        [&_p]:text-[var(--text-primary)] [&_p]:mb-6 [&_p]:leading-relaxed
                        [&_h1]:text-[var(--text-primary)] [&_h1]:mt-10 [&_h1]:mb-5 [&_h1]:font-bold [&_h1]:text-3xl
                        [&_h2]:text-[var(--text-primary)] [&_h2]:mt-10 [&_h2]:mb-5 [&_h2]:font-bold [&_h2]:text-2xl
                        [&_h3]:text-[var(--text-primary)] [&_h3]:mt-10 [&_h3]:mb-5 [&_h3]:font-bold [&_h3]:text-xl
                        [&_code]:bg-[rgba(212,129,107,0.1)] [&_code]:border [&_code]:border-[rgba(212,129,107,0.2)]
                        [&_code]:py-1 [&_code]:px-2 [&_code]:rounded [&_code]:font-[var(--font-mono)]
                        [&_code]:text-[0.9em] [&_code]:text-[var(--rust)]
                        [&_pre]:bg-black/40 [&_pre]:border [&_pre]:border-[var(--border)] [&_pre]:rounded-lg
                        [&_pre]:p-6 [&_pre]:my-8 [&_pre]:overflow-x-auto
                        [&_pre_code]:bg-transparent [&_pre_code]:border-0 [&_pre_code]:p-0
                        [&_pre_code]:text-[var(--text-primary)] [&_pre_code]:text-sm [&_pre_code]:leading-relaxed
                        [&_ul]:my-6 [&_ul]:pl-8 [&_ul]:text-[var(--text-primary)]
                        [&_ol]:my-6 [&_ol]:pl-8 [&_ol]:text-[var(--text-primary)]
                        [&_li]:mb-2
                        [&_a]:text-[var(--rust)] [&_a]:underline [&_a]:decoration-[rgba(212,129,107,0.3)]
                        [&_a]:transition-all [&_a]:duration-200
                        [&_a:hover]:decoration-[var(--rust)]
                        [&_video]:w-full [&_video]:my-8 [&_video]:rounded-lg [&_video]:border [&_video]:border-[var(--border)]
                        [&_img]:w-full [&_img]:my-8 [&_img]:rounded-lg [&_img]:border [&_img]:border-[var(--border)]">
        <div dangerouslySetInnerHTML={{ __html: mdParser.render(post.content || '') }} />
      </article>

      {/* Back link at bottom */}
      <Link 
        to="/" 
        className="inline-block py-4 px-8 bg-[var(--bg-card)] border border-[var(--border)] 
                   text-[var(--text-muted)] font-semibold transition-all duration-300
                   hover:border-[var(--rust)] hover:text-[var(--text-primary)] hover:-translate-y-0.5
                   hover:shadow-[0_4px_12px_rgba(0,0,0,0.3)]"
      >
        ← Back to home
      </Link>
    </div>
  );
}
