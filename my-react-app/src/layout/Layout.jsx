import { NavLink, Outlet } from "react-router-dom";
import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import "./Layout.css";
import DiscountGameModal from "../components/DiscountGameModal";

export default function Layout() {
  const { user, logout } = useAuth();
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "dark");
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isGameOpen, setIsGameOpen] = useState(false);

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

          {/* Левая часть: Заказы и Корзина */}
          <div className="d-flex align-items-center gap-2 order-2 order-md-1">
            {user && (
              <>
                <NavLink
                  className="btn btn-outline-success fw-semibold px-3"
                  to="/shop"
                >
                  Магазин
                </NavLink>
                <NavLink
                  className="btn btn-outline-success fw-semibold px-3"
                  to="/orders"
                >
                  Заказы
                </NavLink>
                <NavLink
                  className="btn btn-outline-success fw-semibold px-3"
                  to="/basket"
                >
                  Корзина
                </NavLink>
                <button
                  className="btn btn-warning fw-bold px-3 ms-2"
                  onClick={() => setIsGameOpen(true)}
                  title="Играть и получить скидку!"
                >
                  %
                </button>
              </>
            )}
          </div>

          {/* Центр: Логотип */}
          <div className="order-1 order-md-2 flex-grow-1 text-center">
            <NavLink className="navbar-brand text-uppercase fw-bold letter-spacing minecraft-logo m-0 d-inline-block" to="/">
              Minecraft Hub
            </NavLink>
          </div>

          {/* Правая часть: Авторизация и тема */}
          <div className="d-flex align-items-center gap-3 order-3">
            {!user ? (
              <div className="d-flex gap-2">
                <NavLink
                  className="btn btn-outline-success fw-bold px-3"
                  to="/login"
                >
                  Войти
                </NavLink>
                <NavLink
                  className="btn btn-success fw-bold px-3"
                  to="/register"
                >
                  Регистрация
                </NavLink>
              </div>
            ) : (
              <div className="d-flex align-items-center gap-2">
                <span className="fw-bold d-none d-lg-inline">{user.name}</span>
                <button
                  className="btn btn-outline-danger fw-semibold"
                  onClick={logout}
                >
                  Выйти
                </button>
              </div>
            )}

            <button
              className="theme-toggle-btn"
              onClick={toggleTheme}
              title={theme === "dark" ? "Переключить на светлую тему" : "Переключить на темную тему"}
            >
              {theme === "dark" ? "☀️" : "🌙"}
            </button>
          </div>
        </div>
      </header>

      <main className="flex-grow-1">
        <Outlet />
      </main>

      {isGameOpen && <DiscountGameModal onClose={() => setIsGameOpen(false)} />}

      <footer className="footer-theme py-4 mt-auto">
        <div className="container d-flex flex-column flex-md-row justify-content-between gap-3 text-center text-md-start">
          <div className="d-flex flex-column gap-1">
            <p className="mb-0 fw-bold">Навигация:</p>
            <div className="d-flex gap-3 justify-content-center justify-content-md-start">
              <NavLink to="/" className="text-decoration-none text-success">Главная</NavLink>
              <NavLink to="/shop" className="text-decoration-none text-success">Магазин</NavLink>
              <NavLink to="/about" className="text-decoration-none text-success">О нас</NavLink>
              <NavLink to="/contacts" className="text-decoration-none text-success">Контакты</NavLink>
            </div>
          </div>
          <div className="text-md-end">
            <p className="mb-0">
              © {new Date().getFullYear()} Minecraft Hub — ваш гид в мире коллекционного мерча.
            </p>
            <p className="mb-0 opacity-75 small">Лучшие подборки LEGO и игрушек для строителей!</p>
          </div>
        </div>
      </footer>
    </div>
  );
}