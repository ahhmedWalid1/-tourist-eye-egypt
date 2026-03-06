import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { attractions } from "../mockData/attractions";
import { hotels } from "../mockData/hotels";
import { restaurants } from "../mockData/restaurants";
import AttractionCard from "../components/AttractionCard";
import HotelCard from "../components/HotelCard";
import RestaurantCard from "../components/RestaurantCard";
import { Helmet } from "react-helmet";

const HomePage = () => {
  const { t } = useTranslation();

  const topAttractions = [...attractions]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 4);

  const topHotels = [...hotels].sort((a, b) => b.rating - a.rating).slice(0, 3);
  const topRestaurants = [...restaurants]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 3);

  return (
    <div className="page">
      <Helmet>
        <title>{t("appName")} – {t("tagline")}</title>
      </Helmet>
      <section className="hero">
        <div className="hero-content">
          <h1>
            {t("tagline")}
          </h1>
          <p>
            {t("home.heroParagraph")}
          </p>
          <div className="hero-actions">
            <Link to="/plan" className="btn-primary">
              {t("planner.title")}
            </Link>
            <Link to="/destinations" className="btn-secondary">
              {t("actions.exploreEgypt")}
            </Link>
          </div>
        </div>
        <div className="hero-visual" />
      </section>

      <section className="section">
        <header className="section-header">
          <h2>{t("home.topAttractions")}</h2>
          <Link to="/explorer">{t("home.viewAll")}</Link>
        </header>
        <div className="grid grid-3">
          {topAttractions.map((a) => (
            <AttractionCard key={a.id} attraction={a} />
          ))}
        </div>
      </section>

      <section className="section">
        <header className="section-header">
          <h2>{t("home.stayWithAView")}</h2>
          <Link to="/destinations">{t("home.browseDestinations")}</Link>
        </header>
        <div className="grid grid-3">
          {topHotels.map((h) => (
            <HotelCard key={h.id} hotel={h} />
          ))}
        </div>
      </section>

      <section className="section">
        <header className="section-header">
          <h2>{t("home.tasteEgypt")}</h2>
          <Link to="/explorer">{t("home.seeMoreRestaurants")}</Link>
        </header>
        <div className="grid grid-3">
          {topRestaurants.map((r) => (
            <RestaurantCard key={r.id} restaurant={r} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;


