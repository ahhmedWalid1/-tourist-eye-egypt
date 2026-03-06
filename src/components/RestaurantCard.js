import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import FavoriteButton from "./FavoriteButton";

const RestaurantCard = ({ restaurant }) => {
  if (!restaurant) return null;
  const { i18n, t } = useTranslation();
  const isAr = i18n.language === "ar";
  const title =
    isAr && restaurant.nameAr ? restaurant.nameAr : restaurant.name;
  const cuisine =
    isAr && restaurant.cuisineAr ? restaurant.cuisineAr : restaurant.cuisine;
  const description =
    isAr && restaurant.descriptionAr
      ? restaurant.descriptionAr
      : restaurant.description;

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${restaurant.lat},${restaurant.lng}`;
  const streetViewUrl = `https://www.google.com/maps/@${restaurant.lat},${restaurant.lng},3a,75y,90t`;
  return (
    <motion.article
      className="card card-restaurant"
      whileHover={{ y: -4, boxShadow: "0 18px 40px rgba(15,23,42,0.18)" }}
      transition={{ duration: 0.2 }}
    >
      <Link to={`/restaurants/${restaurant.id}`} className="card-link">
        <div className="card-media">
          <img src={restaurant.photoUrl} alt={title} />
          <FavoriteButton id={restaurant.id} />
          <div className="card-badge">{restaurant.governorate}</div>
        </div>
        <div className="card-body">
          <h3>{title}</h3>
          <p className="card-meta">
            <span>★ {restaurant.rating.toFixed(1)}</span>
            <span>{cuisine}</span>
          </p>
          <p className="card-meta">
            <span>
              {t("actions.pricePerPerson", { price: restaurant.cost })}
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

export default RestaurantCard;


