import { NavLink, Outlet } from "react-router-dom";
import { useState, useEffect } from "react";
import "./Layout.css";

export default function Layout() {
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "dark");
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY < 10) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <div className="app-shell d-flex flex-column min-vh-100">
      <header className={`border-bottom shadow-sm ${!isVisible ? "header-hidden" : ""}`}>
        <div className="container py-3 d-flex flex-column flex-md-row align-items-center justify-content-between gap-3">
          <NavLink className="navbar-brand text-uppercase fw-bold letter-spacing minecraft-logo" to="/">
            Minecraft Hub
          </NavLink>
          <nav className="d-flex align-items-center gap-3">
            <NavLink
              className="btn btn-outline-success fw-semibold px-4"
              to="/orders"
            >
              📦 Заказы
            </NavLink>
            <NavLink
              className="btn btn-outline-success fw-semibold px-4"
              to="/basket"
            >
              🛒 Корзина
            </NavLink>
            <button
              className="theme-toggle-btn"
              onClick={toggleTheme}
              title={theme === "dark" ? "Переключить на светлую тему" : "Переключить на темную тему"}
            >
              {theme === "dark" ? "☀️" : "🌙"}
            </button>
          </nav>
        </div>
      </header>

      <main className="flex-grow-1">
        <Outlet />
      </main>

      <footer className="footer-theme py-4 mt-auto">
        <div className="container d-flex flex-column flex-md-row justify-content-between gap-3 text-center text-md-start">
          <p className="mb-0">
            © {new Date().getFullYear()} Minecraft Hub — ваш гид в мире коллекционного мерча и подарков.
          </p>
          <p className="mb-0">Лучшие подборки LEGO, книг и мягких игрушек для строителей любого возраста!</p>
        </div>
      </footer>
    </div>
  );
}