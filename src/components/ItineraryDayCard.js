import React from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import AttractionCard from "./AttractionCard";
import RestaurantCard from "./RestaurantCard";
import HotelCard from "./HotelCard";

const ItineraryDayCard = ({ day }) => {
  if (!day) return null;
  const { t } = useTranslation();
  const dateLabel = day.date
    ? new Date(day.date).toLocaleDateString()
    : null;

  return (
    <motion.section
      className="itinerary-day-card"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <header className="itinerary-day-header">
        <div>
          <h2>
            {t("itinerary.day")} {day.day} – {day.governorateId}
          </h2>
          {dateLabel && <p className="itinerary-day-date">{dateLabel}</p>}
        </div>
        <div className="itinerary-day-meta">
          <span>
            {t("budget.estimatedTotal")}: {day.dailyCost.toLocaleString()} EGP
          </span>
        </div>
      </header>

      {day.transportation && (
        <div className="itinerary-transport">
          <strong>{t("itinerary.transportation")}:</strong>{" "}
          {day.transportation.type} from {day.transportation.from} to{" "}
          {day.transportation.to} – ~
          {day.transportation.estimatedCost.toLocaleString()} EGP
        </div>
      )}

      <div className="itinerary-activities-grid">
        <div className="itinerary-activities-column">
          <h3>{t("itinerary.activities")}</h3>
          {day.activities.map((activity) => (
            <div key={activity.id} className="itinerary-activity-wrapper">
              <div className="itinerary-time-pill">
                {t(`itinerary.times.${activity.timeOfDay}`)}
              </div>
              <AttractionCard attraction={activity} />
            </div>
          ))}
          {day.activities.length === 0 && (
            <p className="itinerary-empty">
              {t("itinerary.activities")} –{" "}
              {t("explorer.empty")}
            </p>
          )}
        </div>
        <div className="itinerary-side-column">
          {day.dining?.lunch && (
            <div className="itinerary-side-block">
              <h3>Lunch</h3>
              <RestaurantCard restaurant={day.dining.lunch} />
            </div>
          )}
          {day.dining?.dinner && (
            <div className="itinerary-side-block">
              <h3>Dinner</h3>
              <RestaurantCard restaurant={day.dining.dinner} />
            </div>
          )}
          {day.accommodation && (
            <div className="itinerary-side-block">
              <h3>{t("itinerary.accommodation")}</h3>
              <HotelCard hotel={day.accommodation} />
            </div>
          )}
        </div>
      </div>
    </motion.section>
  );
};

export default ItineraryDayCard;


