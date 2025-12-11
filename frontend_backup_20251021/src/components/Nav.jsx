// src/components/Nav.jsx
import { useState } from "react";
import { Link } from "react-router-dom";
import "./Nav.css";

export default function Nav({ onNewPostClick }) {
  const [open, setOpen] = useState(false);
  const [rev, setRev]   = useState(false);

  // Flip‐wave animation
  useState(() => {
    const id = setInterval(() => setRev((r) => !r), 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <nav className="navbar">
      {/* “J K B” logo as a button—delegate to onNewPostClick */}
      <button
        type="button"
        className={`logo ${rev ? "rev" : ""}`}
        onClick={onNewPostClick}
        aria-label="Create a new post"
      >
        <span className="logo-letter l1">J</span>
        <span className="logo-letter l2">K</span>
        <span className="logo-letter l3">B</span>
      </button>

      {/* Hamburger for mobile */}
      <button
        className="hamburger"
        aria-label="Open menu"
        onClick={() => setOpen((o) => !o)}
      >
        <span className="bar" /><span className="bar" /><span className="bar" />
      </button>

      {/* Slide‐down mobile menu */}
      <div className={`mobile-menu ${open ? "open" : ""}`}>
        <Link to="/" onClick={() => setOpen(false)}>
          Home
        </Link>
        <Link to="/categories" onClick={() => setOpen(false)}>
          Categories
        </Link>
      </div>
    </nav>
  );
}
