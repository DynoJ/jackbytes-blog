import { useState } from "react";
import { Link } from "react-router-dom";

export default function Nav({ onNewPostClick }) {
  const [open, setOpen] = useState(false);

  return (
    <nav className="flex justify-between items-center py-8 px-[var(--container-padding)] max-w-[var(--max-width)] 
                    mx-auto border-b border-[var(--border)] relative">
      {/* Logo with terminal prompt - clickable to create new post */}
      <button
        type="button"
        className="text-xl font-extrabold tracking-tight font-[var(--font-mono)] text-[var(--text-primary)] 
                   bg-transparent border-none cursor-pointer p-0 transition-transform duration-200
                   hover:-translate-y-0.5"
        onClick={onNewPostClick}
        aria-label="Create a new post"
      >
        <span className="text-[var(--rust)] mr-1.5 opacity-70">&gt;</span>JWK
      </button>

      {/* Desktop links */}
      <div className="hidden md:flex gap-8 text-sm font-medium">
        <Link 
          to="/" 
          className="relative text-[var(--text-muted)] no-underline transition-colors duration-200
                   hover:text-[var(--text-primary)]
                   after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 
                   after:bg-[var(--rust)] after:transition-[width] after:duration-200
                   hover:after:w-full"
        >
          Home
        </Link>
        <Link 
          to="/categories"
          className="relative text-[var(--text-muted)] no-underline transition-colors duration-200
                   hover:text-[var(--text-primary)]
                   after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 
                   after:bg-[var(--rust)] after:transition-[width] after:duration-200
                   hover:after:w-full"
        >
          Categories
        </Link>
        <Link 
          to="/subscribe"
          className="relative text-[var(--text-muted)] no-underline transition-colors duration-200
                   hover:text-[var(--text-primary)]
                   after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 
                   after:bg-[var(--rust)] after:transition-[width] after:duration-200
                   hover:after:w-full"
        >
          RSS
        </Link>
        <a 
          href="https://github.com/DynoJ" 
          target="_blank" 
          rel="noopener noreferrer"
          className="relative text-[var(--text-muted)] no-underline transition-colors duration-200
                   hover:text-[var(--text-primary)]
                   after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 
                   after:bg-[var(--rust)] after:transition-[width] after:duration-200
                   hover:after:w-full"
        >
          GitHub
        </a>
      </div>

      {/* Mobile hamburger */}
      <button
        className="md:hidden flex flex-col gap-[5px] bg-transparent border-none cursor-pointer p-2"
        aria-label="Toggle menu"
        onClick={() => setOpen(!open)}
      >
        <span className="w-6 h-0.5 bg-[var(--text-primary)] transition-all duration-300" />
        <span className="w-6 h-0.5 bg-[var(--text-primary)] transition-all duration-300" />
        <span className="w-6 h-0.5 bg-[var(--text-primary)] transition-all duration-300" />
      </button>

      {/* Mobile menu */}
      <div className={`absolute top-full left-0 right-0 bg-[var(--bg-card)] border-b border-[var(--border)] 
                      flex flex-col overflow-hidden z-[100] transition-[max-height] duration-300
                      ${open ? 'max-h-[300px]' : 'max-h-0'}`}>
        <Link 
          to="/" 
          onClick={() => setOpen(false)}
          className="py-5 px-[var(--container-padding)] text-[var(--text-muted)] no-underline 
                   border-b border-[var(--border)] transition-all duration-200 font-medium
                   hover:text-[var(--text-primary)] hover:bg-[rgba(212,129,107,0.05)] 
                   hover:pl-[calc(var(--container-padding)+1rem)]"
        >
          Home
        </Link>
        <Link 
          to="/categories" 
          onClick={() => setOpen(false)}
          className="py-5 px-[var(--container-padding)] text-[var(--text-muted)] no-underline 
                   border-b border-[var(--border)] transition-all duration-200 font-medium
                   hover:text-[var(--text-primary)] hover:bg-[rgba(212,129,107,0.05)] 
                   hover:pl-[calc(var(--container-padding)+1rem)]"
        >
          Categories
        </Link>
        <Link 
          to="/subscribe" 
          onClick={() => setOpen(false)}
          className="py-5 px-[var(--container-padding)] text-[var(--text-muted)] no-underline 
                   border-b border-[var(--border)] transition-all duration-200 font-medium
                   hover:text-[var(--text-primary)] hover:bg-[rgba(212,129,107,0.05)] 
                   hover:pl-[calc(var(--container-padding)+1rem)]"
        >
          RSS
        </Link>
        <a 
          href="https://github.com/DynoJ" 
          target="_blank" 
          rel="noopener noreferrer"
          onClick={() => setOpen(false)}
          className="py-5 px-[var(--container-padding)] text-[var(--text-muted)] no-underline 
                   border-b border-[var(--border)] transition-all duration-200 font-medium
                   hover:text-[var(--text-primary)] hover:bg-[rgba(212,129,107,0.05)] 
                   hover:pl-[calc(var(--container-padding)+1rem)]"
        >
          GitHub
        </a>
      </div>
    </nav>
  );
}
