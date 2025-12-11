import { useState, useEffect, useRef } from 'react';
import './LoginModal.css';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase';  // ✅ ensure correct import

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

      // ✅ Store token locally (used for protected POSTs)
      localStorage.setItem('adminToken', token);

      // ✅ Notify parent and close modal
      onSuccess(token);
      onClose();
    } catch (error) {
      console.error(error);
      setErr('Invalid credentials or network error');
    }
  }

  return (
    <div className="modal-backdrop">
      <div className="modal-container">
        <button className="modal-close" onClick={onClose} aria-label="Close">×</button>
        <h2 className="modal-title">Login</h2>
        {err && <p className="modal-error">{err}</p>}
        <form onSubmit={submit} className="modal-form">
          <input
            ref={userRef}
            className="modal-input"
            placeholder="Email"
            value={u}
            onChange={(e) => setU(e.target.value)}
            required
          />
          <input
            type="password"
            className="modal-input"
            placeholder="Password"
            value={p}
            onChange={(e) => setP(e.target.value)}
            required
          />
          <button type="submit" className="modal-submit">Log In</button>
        </form>
      </div>
    </div>
  );
}
