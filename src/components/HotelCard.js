import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import FavoriteButton from "./FavoriteButton";

const HotelCard = ({ hotel }) => {
  if (!hotel) return null;
  const { i18n, t } = useTranslation();
  const isAr = i18n.language === "ar";
  const title = isAr && hotel.nameAr ? hotel.nameAr : hotel.name;
  const description =
    isAr && hotel.descriptionAr ? hotel.descriptionAr : hotel.description;

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${hotel.lat},${hotel.lng}`;
  return (
    <motion.article
      className="card card-hotel"
      whileHover={{ y: -4, boxShadow: "0 18px 40px rgba(15,23,42,0.18)" }}
      transition={{ duration: 0.2 }}
    >
      <Link to={`/hotels/${hotel.id}`} className="card-link">
        <div className="card-media">
          <img src={hotel.photoUrl} alt={title} />
          <FavoriteButton id={hotel.id} />
          <div className="card-badge">{hotel.governorate}</div>
        </div>
        <div className="card-body">
          <h3>{title}</h3>
          <p className="card-meta">
            <span>★ {hotel.rating.toFixed(1)}</span>
            <span>{hotel.tier}</span>
          </p>
          <p className="card-meta">
            <span>
              {t("actions.pricePerNight", {
                price: hotel.costPerNight,
              })}
            </span>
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
          </div>
        </div>
      </Link>
    </motion.article>
  );
};

export default HotelCard;


