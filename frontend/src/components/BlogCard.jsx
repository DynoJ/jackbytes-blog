import { Link } from 'react-router-dom';

export default function BlogCard({ post }) {
  // Format date to ISO format (YYYY-MM-DD)
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';

    const date = new Date(dateString);

    // Check if date is valid
    if (isNaN(date.getTime())) {
      return dateString; // Return original if invalid
    }

    return date.toISOString().split('T')[0];
  };

  // Estimate reading time (rough: ~200 words per minute)
  const estimateReadTime = (content) => {
    if (!content) return '1 min';
    const words = content.trim().split(/\s+/).length;
    const minutes = Math.ceil(words / 200);
    return `${minutes} min`;
  };

  // Strip markdown formatting for preview
  const getPlainTextPreview = (markdown, length = 150) => {
    if (!markdown) return '';

    // Remove HTML tags
    let text = markdown.replace(/<[^>]*>/g, '');

    // Remove markdown links but keep text: [text](url) -> text
    text = text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');

    // Remove images: ![alt](url) -> ''
    text = text.replace(/!\[([^\]]*)\]\([^)]+\)/g, '');

    // Remove markdown formatting (bold, italic, code)
    text = text.replace(/[*_`#]/g, '');

    // Remove extra whitespace
    text = text.replace(/\s+/g, ' ').trim();

    return text.substring(0, length);
  };

  // Capitalize category
  const prettyCat = post.category
    ? post.category.charAt(0).toUpperCase() + post.category.slice(1)
    : 'Uncategorized';

  return (
    <Link
      to={`/posts/${post.id}`}
      className="relative flex flex-col bg-[var(--bg-card)] border border-[var(--border)] p-8 md:p-6
                 transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] cursor-pointer
                 no-underline text-inherit
                 before:content-[''] before:absolute before:top-0 before:left-0 before:w-[3px]
                 before:h-0 before:bg-[var(--rust)] before:transition-[height] before:duration-300 before:ease-in-out
                 hover:-translate-y-1 hover:border-[rgba(212,129,107,0.3)]
                 hover:shadow-[0_12px_24px_rgba(0,0,0,0.3),0_0_0_1px_rgba(212,129,107,0.1)]
                 hover:before:h-full"
    >
      {/* Header with category and date */}
      <div className="flex justify-between items-center mb-6">
        <span className="px-3 py-1.5 bg-[rgba(212,129,107,0.1)] border border-[rgba(212,129,107,0.3)]
                       text-[var(--rust)] uppercase tracking-wider font-semibold text-[0.7rem]">
          {prettyCat}
        </span>
        <span className="text-[var(--text-muted)] text-[0.85rem] font-medium font-[var(--font-mono)]">
          {formatDate(post.publishDate)}
        </span>
      </div>

      {/* Title and preview */}
      <h3 className="text-2xl md:text-[1.3rem] font-bold leading-tight mb-4 tracking-tight text-[var(--text-primary)]">
        {post.title}
      </h3>
      <p className="text-[var(--text-muted)] leading-relaxed flex-grow mb-auto">
        {getPlainTextPreview(post.content)}...
      </p>

      {/* Footer with read time */}
      <div className="mt-6 pt-6 border-t border-[var(--border)] flex flex-col md:flex-row justify-between
                    items-start md:items-center gap-4 md:gap-4">
        <div className="flex flex-wrap gap-2 font-[var(--font-mono)] text-[0.7rem] flex-1">
          {post.tags?.map((tag, idx) => (
            <span
              key={idx}
              className="px-2 py-1 bg-zinc-800 border border-zinc-700 text-gray-400 uppercase tracking-wider font-semibold text-xs"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="text-[0.8rem] text-[var(--text-muted)] font-medium whitespace-nowrap font-[var(--font-mono)]">
          {estimateReadTime(post.content)}
        </div>
      </div>
    </Link>
  );
}
