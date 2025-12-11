import { Link } from 'react-router-dom';
import './BlogCard.css';

export default function BlogCard({ post }) {
  const niceDate  = new Date(post.publishDate).toLocaleDateString();
  const prettyCat = post.category[0].toUpperCase() + post.category.slice(1);

  return (
    <Link to={`/posts/${post.id}`} className="card">
      <div className="card__header">
        <h3 className="card__title">{post.title}</h3>
        <span className="card__tag">{prettyCat}</span>
      </div>

      <p className="card__meta">{niceDate}</p>

      <p className="card__excerpt">
        {post.content.slice(0, 100)}…
      </p>
    </Link>
  );
}