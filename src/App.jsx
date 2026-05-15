import { useState } from "react";
import Home from "./pages/home";
import About from "./pages/about";
import AdminPanel from "./pages/AdminPanel";
import "./App.css";
import logo from "./assets/logo.png";
// ⚠️ APNA URL YAHA PASTE KARO (Step 3.7 wala)
const SHEET_API_URL = "https://script.google.com/macros/s/AKfycbyHlsZzvfi7hpll0t4ieu_VqfF82b9IuddR3L6poYu605q9Unxyi7RMe5FVEgNPcaohWw/exec";

export default function App() {
  const [page, setPage] = useState("home");

  return (
    <div className="app">
      {page !== "admin" && (
        <nav className="navbar">
          <div className="nav-logo" onClick={() => setPage("home")}>
            <img src={logo} alt="The Glass Art" className="nav-logo-img" />
            <div className="nav-logo-wordmark">
              <span className="nav-logo-name">The Glass Art</span>
              <span className="nav-logo-tag">Bhopal</span>
            </div>
          </div>

          <div className="nav-links">
            <button
              className={`nav-link ${page === "home" ? "active" : ""}`}
              onClick={() => setPage("home")}
            >Home</button>
            <button
              className={`nav-link ${page === "about" ? "active" : ""}`}
              onClick={() => setPage("about")}
            >About</button>
          </div>

          <div className="nav-right">
            <button className="admin-tiny-btn" title="Admin" onClick={() => setPage("admin")}>⚙</button>
          </div>
        </nav>
      )}

      <main className="main-content">
        {page === "home"  && <Home />}
        {page === "about" && <About />}
        {page === "admin" && <AdminPanel onExit={() => setPage("home")} />}
      </main>

      {page !== "admin" && (
        <footer className="footer">
          <div className="footer-inner">
            <img src={logo} alt="The Glass Art" className="footer-logo" />
            <div className="footer-divider" />
            <div className="footer-text">
              <p className="footer-copy">© 2025 The Glass Art. All Rights Reserved.</p>
              <p className="footer-sub">Since 2001 · Complete Glass & Profile Solution · Bhopal, M.P.</p>
            </div>
            <span className="footer-badge">✦ Premium Glass Solutions</span>
          </div>
        </footer>
      )}
    </div>
  );
}