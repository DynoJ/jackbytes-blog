import { useState } from 'react';

export default function SubscribePage() {
  const feedUrl = 'https://jackbytes.tech/api/rss';
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(feedUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const readers = [
    { name: 'Feedly', url: `https://feedly.com/i/subscription/feed/${feedUrl}` },
    { name: 'Inoreader', url: `https://www.inoreader.com/?add_feed=${feedUrl}` },
    { name: 'NewsBlur', url: `https://newsblur.com/?url=${feedUrl}` },
  ];

  return (
    <div className="max-w-2xl mx-auto px-[var(--container-padding)] py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-extrabold mb-4 text-[var(--text-primary)]">
          Subscribe via RSS
        </h1>
        <p className="text-[var(--text-muted)] text-lg leading-relaxed">
          Get notified of new posts automatically using an RSS reader app. No email required, no tracking.
        </p>
      </div>

      <div className="bg-[var(--bg-card)] border border-[var(--border)] rounded-lg p-6 mb-8">
        <label className="block text-sm font-semibold mb-3 text-[var(--text-primary)]">
          Feed URL:
        </label>
        <div className="flex gap-3">
          <input
            type="text"
            value={feedUrl}
            readOnly
            className="flex-1 px-4 py-3 bg-[var(--bg-primary)] border border-[var(--border)] rounded-lg 
                     text-[var(--text-primary)] font-mono text-sm focus:outline-none focus:border-[var(--rust)]"
          />
          <button
            onClick={copyToClipboard}
            className="px-6 py-3 bg-[var(--rust)] text-white font-semibold rounded-lg 
                     hover:opacity-90 transition-opacity duration-200 min-w-[100px]"
          >
            {copied ? '✓ Copied!' : 'Copy'}
          </button>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-bold mb-4 text-[var(--text-primary)]">
          Quick Subscribe:
        </h2>
        <div className="flex flex-col gap-3">
          {readers.map(reader => (
            <a
              key={reader.name}
              href={reader.url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-4 bg-[var(--bg-card)] border border-[var(--border)] rounded-lg 
                       text-[var(--text-primary)] font-medium text-center
                       hover:border-[var(--rust)] hover:bg-[rgba(212,129,107,0.05)] 
                       transition-all duration-200"
            >
              Subscribe with {reader.name} →
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
