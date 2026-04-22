import { NavLink, Outlet } from "react-router-dom";
import { BACKEND_APP_URL } from "../config/api";
import { ThemeSwitcher } from "./ThemeSwitcher";

export function Layout() {
  return (
    <div className="app-frame">
      <header className="site-header">
        <div className="brand">
          <div className="brand-mark">Q2</div>
          <div>
            <h1 className="brand-title">Todo Management System</h1>
            <p className="brand-subtitle">
              React + Vite frontend linked to the TodoApi backend.
            </p>
          </div>
        </div>

        <nav className="site-nav" aria-label="Main navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Todo List
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            About
          </NavLink>
        </nav>

        <ThemeSwitcher />
      </header>

      <main className="page-grid">
        <Outlet />
      </main>

      <footer className="footer-note">
        Frontend target:
        <code> {BACKEND_APP_URL} </code>
      </footer>
    </div>
  );
}
