import React from "react";
import { Helmet } from "react-helmet";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import { useTranslation } from "react-i18next";
import { attractions } from "../mockData/attractions";
import { Link } from "react-router-dom";

import "leaflet/dist/leaflet.css";

// Fix default icon paths for Leaflet in bundlers
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

const MapExplorerPage = () => {
  const center = [26.8206, 30.8025]; // Egypt centroid-ish
  const { t, i18n } = useTranslation();

  return (
    <div className="page">
      <Helmet>
        <title>{t("mapExplorer.title")} – Tourist Eye</title>
      </Helmet>
      <section className="section">
        <header className="section-header">
          <h1>{t("mapExplorer.title")}</h1>
          <p>{t("mapExplorer.description")}</p>
        </header>
        <div className="map-wrapper">
          <MapContainer
            center={center}
            zoom={5}
            scrollWheelZoom={false}
            className="map-container"
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {attractions.map((a) => (
              <Marker key={a.id} position={[a.lat, a.lng]}>
                <Popup>
                  <div className="map-popup">
                    <strong>
                      {i18n.language === "ar" && a.nameAr ? a.nameAr : a.name}
                    </strong>
                    <p>
                      ★ {a.rating.toFixed(1)} – {a.governorate}
                    </p>
                    <Link to={`/attractions/${a.id}`}>
                      {t("mapExplorer.viewDetails")}
                    </Link>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      </section>
    </div>
  );
};

export default MapExplorerPage;


