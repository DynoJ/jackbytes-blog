import { useState, useEffect } from 'react';

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    // Check localStorage for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
      setIsDark(false);
      document.body.classList.add('light-mode');
    }
  }, []);

  const toggleTheme = () => {
    setIsDark(!isDark);
    
    if (isDark) {
      // Switching to light mode
      document.body.classList.add('light-mode');
      localStorage.setItem('theme', 'light');
    } else {
      // Switching to dark mode
      document.body.classList.remove('light-mode');
      localStorage.setItem('theme', 'dark');
    }
  };

  return (
    <button 
      className="fixed bottom-6 right-6 md:bottom-8 md:right-8 w-[45px] h-[45px] md:w-[50px] md:h-[50px]
                 bg-[var(--bg-card)] border border-[var(--border)] rounded-full
                 flex items-center justify-center cursor-pointer text-xl md:text-[1.3rem]
                 transition-all duration-300 z-[1000]
                 shadow-[0_4px_12px_rgba(0,0,0,0.2)]
                 hover:border-[var(--rust)] hover:-translate-y-1 hover:rotate-[20deg]
                 hover:shadow-[0_8px_24px_rgba(0,0,0,0.3)]
                 active:-translate-y-0.5 active:rotate-[20deg]" 
      onClick={toggleTheme}
      aria-label="Toggle theme"
    >
      {isDark ? '☀️' : '🌙'}
    </button>
  );
}
