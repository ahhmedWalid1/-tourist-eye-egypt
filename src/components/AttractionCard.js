import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import FavoriteButton from "./FavoriteButton";

const AttractionCard = ({ attraction }) => {
  if (!attraction) return null;
  const { i18n, t } = useTranslation();
  const isAr = i18n.language === "ar";
  const title = isAr && attraction.nameAr ? attraction.nameAr : attraction.name;
  const description =
    isAr && attraction.descriptionAr
      ? attraction.descriptionAr
      : attraction.description;

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${attraction.lat},${attraction.lng}`;
  const streetViewUrl = `https://www.google.com/maps/@${attraction.lat},${attraction.lng},3a,75y,90t`;

  return (
    <motion.article
      className="card card-attraction"
      whileHover={{ y: -4, boxShadow: "0 18px 40px rgba(15,23,42,0.18)" }}
      transition={{ duration: 0.2 }}
    >
      <Link to={`/attractions/${attraction.id}`} className="card-link">
        <div className="card-media">
          <img src={attraction.photoUrl} alt={title} />
          <FavoriteButton id={attraction.id} />
          <div className="card-badge">{attraction.governorate}</div>
        </div>
        <div className="card-body">
          <h3>{title}</h3>
          <p className="card-meta">
            <span>★ {attraction.rating.toFixed(1)}</span>
            <span>{attraction.type}</span>
            <span>≈ {attraction.durationHours}h</span>
          </p>
          <p className="card-description">{description}</p>
          <div className="card-actions">
            <a
              href={mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-ghost"
            >
              {t("actions.map")}
            </a>
            <a
              href={streetViewUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-ghost"
            >
              {t("actions.streetView")}
            </a>
          </div>
        </div>
      </Link>
    </motion.article>
  );
};

export default AttractionCard;


