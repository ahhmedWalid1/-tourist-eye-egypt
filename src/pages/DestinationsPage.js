import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet";
import { useTranslation } from "react-i18next";
import { governorates } from "../mockData/governorates";

const DestinationsPage = () => {
  const { i18n } = useTranslation();
  const isAr = i18n.language === "ar";
  return (
    <div className="page">
      <Helmet>
        <title>Destinations across Egypt – Tourist Eye</title>
      </Helmet>
      <section className="section">
        <header className="section-header">
          <h1>{useTranslation().t("destinations.title")}</h1>
          <p>{useTranslation().t("destinations.description")}</p>
        </header>
        <div className="grid grid-3">
          {governorates.map((gov) => {
            const title = isAr && gov.nameAr ? gov.nameAr : gov.name;
            const description =
              isAr && gov.shortDescriptionAr
                ? gov.shortDescriptionAr
                : gov.shortDescription;
            return (
              <article key={gov.id} className="card card-governorate">
                <Link to={`/destinations/${gov.id}`} className="card-link">
                  <div className="card-media">
                    <img src={gov.heroImage} alt={title} />
                    <div className="card-badge">{title}</div>
                  </div>
                  <div className="card-body">
                    <h3>{title}</h3>
                    <p className="card-description">{description}</p>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default DestinationsPage;


