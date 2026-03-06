import React from "react";
import { useParams } from "react-router-dom";
import { Helmet } from "react-helmet";
import { useTranslation } from "react-i18next";
import { restaurants } from "../mockData/restaurants";
import ImageGallery from "../components/ImageGallery";
import FavoriteButton from "../components/FavoriteButton";

const RestaurantDetailsPage = () => {
  const { id } = useParams();
  const { i18n, t } = useTranslation();
  const restaurant = restaurants.find((r) => r.id === id);

  if (!restaurant) {
    return (
      <div className="page">
        <p>{t("governorate.noRestaurants")}</p>
      </div>
    );
  }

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
    <div className="page">
      <Helmet>
        <title>{title} – Tourist Eye</title>
      </Helmet>
      <section className="details-header">
        <div>
          <h1>{title}</h1>
          <p className="details-meta">
            <span>{restaurant.governorate}</span>
            <span>★ {restaurant.rating.toFixed(1)}</span>
            <span>{cuisine}</span>
            <span>
              {t("actions.pricePerPerson", { price: restaurant.cost })}
            </span>
          </p>
        </div>
        <FavoriteButton id={restaurant.id} />
      </section>
      <ImageGallery images={restaurant.gallery} />
      <section className="section">
        <p>{description}</p>
        <div className="details-extra">
          <div>
            {restaurant.openingHours && (
              <>
                <strong>Opening hours</strong>
                <p className="details-meta">{restaurant.openingHours}</p>
              </>
            )}
            {restaurant.tags && (
              <>
                <strong>Tags</strong>
                <div className="tag-row">
                  {restaurant.tags.map((tag) => (
                    <span key={tag} className="tag-pill">
                      {tag}
                    </span>
                  ))}
                </div>
              </>
            )}
          </div>
          {restaurant.reviews && restaurant.reviews.length > 0 && (
            <div>
              <strong>Guest reviews</strong>
              <div className="reviews-list">
                {restaurant.reviews.map((r) => (
                  <div key={r.id} className="review-card">
                    <div className="review-header">
                      <span className="review-author">{r.author}</span>
                      <span className="review-rating">★ {r.rating}</span>
                    </div>
                    <p>{r.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        <div className="details-actions">
          <a
            href={mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-primary"
          >
            {t("actions.openInMaps")}
          </a>
          <a
            href={streetViewUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-secondary"
          >
            {t("actions.openStreetView")}
          </a>
        </div>
      </section>
    </div>
  );
};

export default RestaurantDetailsPage;


