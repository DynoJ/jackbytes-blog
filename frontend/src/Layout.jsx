// src/Layout.jsx
import { Outlet } from 'react-router-dom';
import Nav from './components/Nav';
import ThemeToggle from './components/ThemeToggle';  // ← ADD THIS

export default function Layout() {
  return (
    <>
      <Nav />
      <Outlet />
      <ThemeToggle />
    </>
  );
}
