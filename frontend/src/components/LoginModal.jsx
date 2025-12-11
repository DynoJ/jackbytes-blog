import { useState, useEffect, useRef } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase';

export default function LoginModal({ onClose, onSuccess }) {
  const [u, setU]     = useState('');
  const [p, setP]     = useState('');
  const [err, setErr] = useState('');
  const userRef       = useRef(null);

  useEffect(() => {
    userRef.current?.focus();
  }, []);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  async function submit(e) {
    e.preventDefault();
    setErr('');

    try {
      const cred  = await signInWithEmailAndPassword(auth, u, p);
      const token = await cred.user.getIdToken();

      localStorage.setItem('adminToken', token);

      onSuccess(token);
      onClose();
    } catch (error) {
      console.error(error);
      setErr('Invalid credentials or network error');
    }
  }

  return (
    <div className="fixed inset-0 bg-black/85 backdrop-blur-sm flex items-center justify-center z-[999] animate-in fade-in duration-200">
      <div className="relative bg-[var(--bg-card)] border border-[var(--border)] p-8 w-[360px] rounded-xl 
                    shadow-[0_20px_60px_rgba(0,0,0,0.5)] animate-in zoom-in-95 duration-300">
        <button 
          className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-md
                   text-[var(--text-muted)] text-2xl hover:bg-white/5 hover:text-[var(--text-primary)]
                   transition-all duration-200"
          onClick={onClose} 
          aria-label="Close"
        >
          ×
        </button>
        
        <h2 className="m-0 mb-6 text-2xl font-bold text-[var(--text-primary)]">
          Login
        </h2>
        
        {err && (
          <p className="text-[var(--rust)] bg-[rgba(212,129,107,0.15)] border border-[rgba(212,129,107,0.3)] 
                      p-3 rounded-md mb-4 text-sm">
            {err}
          </p>
        )}
        
        <form onSubmit={submit} className="flex flex-col gap-4">
          <input
            ref={userRef}
            className="p-3 border border-[var(--border)] rounded-md bg-black/30 text-[var(--text-primary)] 
                     text-base transition-all duration-200
                     placeholder:text-[var(--text-muted)] placeholder:opacity-50
                     focus:outline-none focus:border-[var(--rust)] focus:bg-black/40"
            placeholder="Email"
            value={u}
            onChange={(e) => setU(e.target.value)}
            required
          />
          <input
            type="password"
            className="p-3 border border-[var(--border)] rounded-md bg-black/30 text-[var(--text-primary)] 
                     text-base transition-all duration-200
                     placeholder:text-[var(--text-muted)] placeholder:opacity-50
                     focus:outline-none focus:border-[var(--rust)] focus:bg-black/40"
            placeholder="Password"
            value={p}
            onChange={(e) => setP(e.target.value)}
            required
          />
          <button 
            type="submit" 
            className="mt-2 p-3.5 bg-[var(--rust)] text-white rounded-md font-semibold text-base
                     cursor-pointer transition-all duration-200
                     hover:bg-[#c36f5c] hover:-translate-y-0.5
                     active:translate-y-0"
          >
            Log In
          </button>
        </form>
      </div>
    </div>
  );
}
