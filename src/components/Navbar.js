import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import SearchBar from "./SearchBar";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const [query, setQuery] = React.useState("");
  const { user, signOut } = useAuth();

  const cycleLanguage = () => {
    const order = ["en", "ar", "de", "fr"];
    const idx = order.indexOf(i18n.language);
    const next = order[(idx + 1) % order.length];
    i18n.changeLanguage(next);
    localStorage.setItem("tourist-eye-lang", next);
  };

  const handleSearch = (value) => {
    setQuery(value);
    if (location.pathname !== "/explorer") {
      navigate(`/explorer?q=${encodeURIComponent(value)}`);
    }
  };

  return (
    <header className="navbar" role="banner">
      <div className="navbar-inner">
        <div className="navbar-left">
          <Link to="/" className="navbar-brand">
            <span className="brand-mark brand-mark-eye">𓂀</span>
            <div className="brand-text">
              <span className="brand-name">{t("appName")}</span>
              <span className="brand-tagline">{t("tagline")}</span>
            </div>
          </Link>
          <nav className="navbar-links" aria-label="Primary">
            <Link to="/">{t("nav.home")}</Link>
            <Link to="/destinations">{t("nav.destinations")}</Link>
            <Link to="/explorer">{t("nav.explorer")}</Link>
            <Link to="/map">{t("nav.map")}</Link>
            <Link to="/favorites">{t("nav.favorites")}</Link>
          </nav>
        </div>
        <div className="navbar-right">
          <SearchBar value={query} onChange={handleSearch} />
          <button className="btn-outline" onClick={() => navigate("/plan")}>
            {t("nav.planTrip")}
          </button>
          {user ? (
            <>
              <span className="navbar-user">
                {user.name || user.email}
              </span>
              <button
                className="btn-ghost"
                type="button"
                onClick={() => signOut()}
              >
                Sign out
              </button>
            </>
          ) : (
            <>
              <button
                className="btn-ghost"
                type="button"
                onClick={() => navigate("/signin")}
              >
                Sign in
              </button>
              <button
                className="btn-ghost"
                type="button"
                onClick={() => navigate("/register")}
              >
                Register
              </button>
            </>
          )}
          <button className="lang-toggle" onClick={cycleLanguage} type="button">
            {i18n.language.toUpperCase()}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;


