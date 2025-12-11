// src/main.jsx
import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  BrowserRouter,
  Routes,
  Route,
  useNavigate,
  useLocation,
} from "react-router-dom";

import Home           from "./pages/Home";
import NewPost        from "./pages/NewPost";
import Categories     from "./pages/Categories";
import Category       from "./pages/Category";
import Post           from "./pages/Post";
import Nav            from "./components/Nav";
import ProtectedRoute from "./components/ProtectedRoute";
import LoginModal     from "./components/LoginModal"; // ✅ import modal

function App() {
  const [isAuth, setIsAuth] = useState(false);
  const [showLogin, setShowLogin] = useState(false); // ✅ modal toggle
  const navigate = useNavigate();
  const location = useLocation();

  // Redirect to login modal if user hits /new without token
  useEffect(() => {
    if (location.pathname === "/new" && !localStorage.getItem("adminToken")) {
      setShowLogin(true); // ✅ show modal instead of routing
    }
  }, [location.pathname]);

  // Called when “JKB” is clicked
  function handleNewPostClick() {
    if (localStorage.getItem("adminToken")) {
      navigate("/new");
    } else {
      setShowLogin(true); // ✅ show modal overlay
    }
  }

  useEffect(() => {
    if (localStorage.getItem("adminToken")) {
      setIsAuth(true);
    }
  }, []);

  return (
    <>
      <Nav onNewPostClick={handleNewPostClick} />

      <Routes>
        <Route path="/"                  element={<Home />} />
        <Route path="/categories"       element={<Categories />} />
        <Route path="/categories/:slug" element={<Category />} />
        <Route path="/posts/:id"        element={<Post />} />

        {/* ❌ REMOVE the route below */}
        {/* <Route path="/signin" element={<SignIn />} /> */}

        <Route
          path="/new"
          element={
            <ProtectedRoute>
              <NewPost />
            </ProtectedRoute>
          }
        />
      </Routes>

      {/* ✅ Render modal overlay on any page */}
      {showLogin && (
        <LoginModal
          onClose={() => setShowLogin(false)}
          onSuccess={(token) => {
            setIsAuth(true);
            setShowLogin(false);
            navigate("/new"); // ✅ direct to new post page after login
          }}
        />
      )}
    </>
  );
}

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
