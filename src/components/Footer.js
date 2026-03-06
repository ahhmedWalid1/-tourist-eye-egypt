import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const Footer = () => {
  const { t } = useTranslation();
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-left">
          <div className="footer-brand">
            <span className="brand-mark brand-mark-eye">𓂀</span>
            <div>
              <div className="brand-name">{t("appName")}</div>
              <div className="brand-tagline">{t("tagline")}</div>
            </div>
          </div>
          <p className="footer-copy">
            © {year} Tourist Eye. All rights reserved.
          </p>
        </div>
        <div className="footer-links">
          <Link to="/destinations">{t("nav.destinations")}</Link>
          <Link to="/map">{t("nav.map")}</Link>
          <Link to="/plan">{t("nav.planTrip")}</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;


