import React from "react";
import { NavLink, Link } from "react-router-dom";
import {
  BrainCircuit,
  ArrowUpRight,
} from "lucide-react";

const links = [
  ["/", "Home"],
  ["/prediction", "Prediction"],
  ["/dashboard", "Dashboard"],
  ["/analytics", "Analytics"],
  ["/model-insights", "Model Insights"],
  ["/about", "About"],
];

export default function Navbar() {
  return (
    <header className="navbar">
      {/* =========================
          BRAND
      ========================= */}
      <Link to="/" className="brand">
        <span className="brand-icon">
          <BrainCircuit size={21} strokeWidth={2.2} />
        </span>

        <span className="brand-text">
          Salary<span className="accent">AI</span>
        </span>
      </Link>

      {/* =========================
          NAVIGATION
      ========================= */}
      <nav className="nav-links" aria-label="Main navigation">
        {links.map(([path, label]) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/"}
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>

      {/* =========================
          ACTIONS
      ========================= */}
      <div className="navbar-actions">
        <a
          href="https://github.com/gowtham-codegp/Employee-Salary-Prediction-AD"
          target="_blank"
          rel="noopener noreferrer"
          className="nav-github"
        >
          GitHub
          <ArrowUpRight size={15} />
        </a>
      </div>
    </header>
  );
}