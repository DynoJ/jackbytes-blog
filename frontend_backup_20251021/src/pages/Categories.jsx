// src/pages/Categories.jsx
import { Link } from 'react-router-dom';
import './Categories.css';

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
    <main className="categories-page">
      <h1 className="categories-title">Categories</h1>
      <div className="categories-grid">
        {CARD_DATA.map(({ id, label, description }) => (
          <Link key={id} to={`/categories/${id}`} className="category-card">
            <h2>{label}</h2>
            <p>{description}</p>
            <span className="arrow">→</span>
          </Link>
        ))}
      </div>
    </main>
  );
}
