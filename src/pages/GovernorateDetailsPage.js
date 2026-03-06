import React from "react";
import { useParams } from "react-router-dom";
import { Helmet } from "react-helmet";
import { useTranslation } from "react-i18next";
import { governorates } from "../mockData/governorates";
import { attractions } from "../mockData/attractions";
import { hotels } from "../mockData/hotels";
import { restaurants } from "../mockData/restaurants";
import AttractionCard from "../components/AttractionCard";
import HotelCard from "../components/HotelCard";
import RestaurantCard from "../components/RestaurantCard";

const GovernorateDetailsPage = () => {
  const { governorateId } = useParams();
  const gov = governorates.find((g) => g.id === governorateId);
  const { i18n, t } = useTranslation();
  const isAr = i18n.language === "ar";

  if (!gov) {
    return (
      <div className="page">
        <p>{t("governorate.notFound")}</p>
      </div>
    );
  }

  const govAttractions = attractions.filter(
    (a) => a.governorateId === governorateId
  );
  const govHotels = hotels.filter((h) => h.governorateId === governorateId);
  const govRestaurants = restaurants.filter(
    (r) => r.governorateId === governorateId
  );

  return (
    <div className="page">
      <Helmet>
        <title>
          {isAr && gov.nameAr ? gov.nameAr : gov.name} – Tourist Eye
        </title>
      </Helmet>
      <section className="hero hero-governorate">
        <div className="hero-content">
          <h1>{isAr && gov.nameAr ? gov.nameAr : gov.name}</h1>
          <p>
            {isAr && gov.shortDescriptionAr
              ? gov.shortDescriptionAr
              : gov.shortDescription}
          </p>
        </div>
        <div className="hero-visual">
          <img
            src={gov.heroImage}
            alt={isAr && gov.nameAr ? gov.nameAr : gov.name}
          />
        </div>
      </section>

      <section className="section">
        <header className="section-header">
          <h2>
            {t("governorate.topAttractionsIn", {
              name: isAr && gov.nameAr ? gov.nameAr : gov.name,
            })}
          </h2>
        </header>
        <div className="grid grid-3">
          {govAttractions.map((a) => (
            <AttractionCard key={a.id} attraction={a} />
          ))}
          {govAttractions.length === 0 && (
            <p>{t("governorate.noAttractions")}</p>
          )}
        </div>
      </section>

      <section className="section">
        <header className="section-header">
          <h2>{t("governorate.placesToStay")}</h2>
        </header>
        <div className="grid grid-3">
          {govHotels.map((h) => (
            <HotelCard key={h.id} hotel={h} />
          ))}
          {govHotels.length === 0 && <p>{t("governorate.noHotels")}</p>}
        </div>
      </section>

      <section className="section">
        <header className="section-header">
          <h2>{t("governorate.foodAndRestaurants")}</h2>
        </header>
        <div className="grid grid-3">
          {govRestaurants.map((r) => (
            <RestaurantCard key={r.id} restaurant={r} />
          ))}
          {govRestaurants.length === 0 && (
            <p>{t("governorate.noRestaurants")}</p>
          )}
        </div>
      </section>
    </div>
  );
};

export default GovernorateDetailsPage;


