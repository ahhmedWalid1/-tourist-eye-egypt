import React from "react";
import { useParams } from "react-router-dom";
import { Helmet } from "react-helmet";
import { useTranslation } from "react-i18next";
import { attractions } from "../mockData/attractions";
import ImageGallery from "../components/ImageGallery";
import FavoriteButton from "../components/FavoriteButton";

const AttractionDetailsPage = () => {
  const { id } = useParams();
  const { i18n, t } = useTranslation();
  const attraction = attractions.find((a) => a.id === id);

  if (!attraction) {
    return (
      <div className="page">
        <p>{t("governorate.noAttractions")}</p>
      </div>
    );
  }

  const isAr = i18n.language === "ar";
  const title = isAr && attraction.nameAr ? attraction.nameAr : attraction.name;
  const description =
    isAr && attraction.descriptionAr
      ? attraction.descriptionAr
      : attraction.description;

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${attraction.lat},${attraction.lng}`;
  const streetViewUrl = `https://www.google.com/maps/@${attraction.lat},${attraction.lng},3a,75y,90t`;

  return (
    <div className="page">
      <Helmet>
        <title>{title} – Tourist Eye</title>
      </Helmet>
      <section className="details-header">
        <div>
          <h1>{title}</h1>
          <p className="details-meta">
            <span>{attraction.governorate}</span>
            <span>★ {attraction.rating.toFixed(1)}</span>
            <span>≈ {attraction.durationHours}h visit</span>
          </p>
        </div>
        <FavoriteButton id={attraction.id} />
      </section>
      <ImageGallery images={attraction.gallery} />
      <section className="section">
        <p>{description}</p>
        <div className="details-extra">
          <div>
            {attraction.openingHours && (
              <>
                <strong>Opening hours</strong>
                <p className="details-meta">{attraction.openingHours}</p>
              </>
            )}
            {attraction.tags && (
              <>
                <strong>Tags</strong>
                <div className="tag-row">
                  {attraction.tags.map((tag) => (
                    <span key={tag} className="tag-pill">
                      {tag}
                    </span>
                  ))}
                </div>
              </>
            )}
          </div>
          {attraction.reviews && attraction.reviews.length > 0 && (
            <div>
              <strong>Guest reviews</strong>
              <div className="reviews-list">
                {attraction.reviews.map((r) => (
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

export default AttractionDetailsPage;


