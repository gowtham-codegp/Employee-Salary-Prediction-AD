import React, { useState, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Prediction from "./pages/Prediction";
import Dashboard from "./pages/Dashboard";
import Analytics from "./pages/Analytics";
import ModelInsights from "./pages/ModelInsights";
import About from "./pages/About";

export default function App() {
  const [theme, setTheme] = useState("light");

  const location = useLocation();

  // Scroll to top whenever route changes
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [location.pathname]);

  return (
    <div className={`app ${theme}`}>

      <Navbar
        theme={theme}
        setTheme={setTheme}
      />

      <main className="page-container">

        <Routes>

          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/prediction"
            element={<Prediction />}
          />

          <Route
            path="/dashboard"
            element={<Dashboard />}
          />

          <Route
            path="/analytics"
            element={<Analytics />}
          />

          <Route
            path="/model-insights"
            element={<ModelInsights />}
          />

          <Route
            path="/about"
            element={<About />}
          />

        </Routes>

      </main>

      <Footer />

    </div>
  );
}