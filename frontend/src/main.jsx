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

import "./index.css";

import Home           from "./pages/Home";
import NewPost        from "./pages/NewPost";
import Categories     from "./pages/Categories";
import Category       from "./pages/Category";
import Post           from "./pages/Post";
import Nav            from "./components/Nav";
import ThemeToggle    from "./components/ThemeToggle";
import ProtectedRoute from "./components/ProtectedRoute";
import LoginModal     from "./components/LoginModal";
import SubscribePage  from "./components/SubscribePage";

function App() {
  const [isAuth, setIsAuth] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (location.pathname === "/new" && !localStorage.getItem("adminToken")) {
      setShowLogin(true);
    }
  }, [location.pathname]);

  function handleNewPostClick() {
    if (localStorage.getItem("adminToken")) {
      navigate("/new");
    } else {
      setShowLogin(true);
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
        <Route path="/subscribe"        element={<SubscribePage />} />

        <Route
          path="/new"
          element={
            <ProtectedRoute>
              <NewPost />
            </ProtectedRoute>
          }
        />
      </Routes>

      <ThemeToggle />

      {showLogin && (
        <LoginModal
          onClose={() => setShowLogin(false)}
          onSuccess={(token) => {
            setIsAuth(true);
            setShowLogin(false);
            navigate("/new");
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
