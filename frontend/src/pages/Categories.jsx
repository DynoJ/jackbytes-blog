// src/pages/Categories.jsx
import { Link } from 'react-router-dom';

const CARD_DATA = [
  {
    id: 'projects',
    label: 'Projects',
    description: 'Discuss completed projects and share reports, demos, files, and anything project-related—a space for reflection.',
  },
  {
    id: 'work',
    label: 'Work',
    description: 'Real-time takeaways from learning and building—insights from courses, tutorials, and hands-on experience.',
  },
  {
    id: 'personal',
    label: 'Personal',
    description: 'Tech interests beyond software development: anything and everything that fascinates me in the broader tech scene.',
  },
];

export default function Categories() {
  return (
    <main className="max-w-[960px] mx-auto my-12 px-4">
      <h1 className="text-center text-4xl mt-36 text-[var(--text-primary)]">
        Categories
      </h1>
      <div className="mt-20 grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-6">
        {CARD_DATA.map(({ id, label, description }) => (
          <Link 
            key={id} 
            to={`/categories/${id}`} 
            className="relative block bg-[var(--bg-card)] rounded-xl p-6 
                     shadow-[0_8px_24px_rgba(0,0,0,0.05)] no-underline text-[var(--text-primary)]
                     transition-all duration-200 border border-[var(--border)]
                     hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(0,0,0,0.1)]
                     hover:border-[var(--rust)]"
          >
            <h2 className="m-0 mb-2 text-2xl font-bold">
              {label}
            </h2>
            <p className="m-0 leading-snug text-[var(--text-muted)]">
              {description}
            </p>
            <span className="absolute right-4 bottom-4 text-xl text-[var(--text-muted)] 
                           transition-colors duration-200 group-hover:text-[var(--rust)]">
              →
            </span>
          </Link>
        ))}
      </div>
    </main>
  );
}
