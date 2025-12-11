// src/Layout.jsx
import { Outlet } from 'react-router-dom';
import Background from './components/Background';
import Nav from './components/Nav';   // your navbar with J K B

export default function Layout() {
  return (
    <>
      <Background />    {/* fixed, fills viewport, z-index −100 */}
      <Nav />           {/* stays above canvas */}
      <Outlet />        {/* renders the page (Home, Categories, …) */}
    </>
  );
}