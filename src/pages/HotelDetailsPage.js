import React from "react";
import { useParams } from "react-router-dom";
import { Helmet } from "react-helmet";
import { useTranslation } from "react-i18next";
import { hotels } from "../mockData/hotels";
import ImageGallery from "../components/ImageGallery";
import FavoriteButton from "../components/FavoriteButton";

const HotelDetailsPage = () => {
  const { id } = useParams();
  const { i18n, t } = useTranslation();
  const hotel = hotels.find((h) => h.id === id);

  if (!hotel) {
    return (
      <div className="page">
        <p>{t("governorate.noHotels")}</p>
      </div>
    );
  }

  const isAr = i18n.language === "ar";
  const title = isAr && hotel.nameAr ? hotel.nameAr : hotel.name;
  const description =
    isAr && hotel.descriptionAr ? hotel.descriptionAr : hotel.description;
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${hotel.lat},${hotel.lng}`;

  return (
    <div className="page">
      <Helmet>
        <title>{title} – Tourist Eye</title>
      </Helmet>
      <section className="details-header">
        <div>
          <h1>{title}</h1>
          <p className="details-meta">
            <span>{hotel.governorate}</span>
            <span>★ {hotel.rating.toFixed(1)}</span>
            <span>{hotel.tier}</span>
            <span>
              {t("actions.pricePerNight", { price: hotel.costPerNight })}
            </span>
          </p>
        </div>
        <FavoriteButton id={hotel.id} />
      </section>
      <ImageGallery images={hotel.gallery} />
      <section className="section">
        <p>{description}</p>
        <div className="details-extra">
          <div>
            {hotel.openingHours && (
              <>
                <strong>Reception</strong>
                <p className="details-meta">{hotel.openingHours}</p>
              </>
            )}
            {hotel.tags && (
              <>
                <strong>Tags</strong>
                <div className="tag-row">
                  {hotel.tags.map((tag) => (
                    <span key={tag} className="tag-pill">
                      {tag}
                    </span>
                  ))}
                </div>
              </>
            )}
          </div>
          {hotel.reviews && hotel.reviews.length > 0 && (
            <div>
              <strong>Guest reviews</strong>
              <div className="reviews-list">
                {hotel.reviews.map((r) => (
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
        </div>
      </section>
    </div>
  );
};

export default HotelDetailsPage;


