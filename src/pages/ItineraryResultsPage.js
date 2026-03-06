import React from "react";
import { useLocation, Link } from "react-router-dom";
import { Helmet } from "react-helmet";
import { useTranslation } from "react-i18next";
import { generateItinerary } from "../utils/itineraryGenerator";
import ItineraryDayCard from "../components/ItineraryDayCard";
import BudgetTracker from "../components/BudgetTracker";

const ItineraryResultsPage = () => {
  const location = useLocation();
  const { t } = useTranslation();
  const params = new URLSearchParams(location.search);

  const days = Number(params.get("days") || "3");
  const budget = Number(params.get("budget") || "15000");
  const tripType = params.get("tripType") || "mixed";
  const travelers = Number(params.get("travelers") || "2");
  const startDate = params.get("startDate") || "";
  const govParam = params.get("govs") || "";
  const governorates = govParam ? govParam.split(",") : ["cairo", "giza"];

  const [result, setResult] = React.useState(null);

  React.useEffect(() => {
    const res = generateItinerary({
      days,
      budget,
      tripType,
      travelers,
      startDate,
      governorates,
    });
    setResult(res);
  }, [days, budget, tripType, travelers, startDate, governorates.join(",")]);

  if (!result) {
    return (
      <div className="page">
        <p>{t("itinerary.generating")}</p>
      </div>
    );
  }

  return (
    <div className="page">
      <Helmet>
        <title>{t("itinerary.summaryTitle")} – Tourist Eye</title>
      </Helmet>
      <section className="section">
        <header className="section-header">
          <h1>{t("itinerary.summaryTitle")}</h1>
          <p>
            {t("itinerary.balancedPlanIntro", {
              days,
              travelers,
              suffix: travelers > 1 ? (t("appName") ? "s" : "") : "",
            })}
          </p>
        </header>

        <BudgetTracker
          plannedBudget={budget}
          totalCost={result.summary.totalCost}
          perPerson={result.summary.perPerson}
        />

        <div className="itinerary-days-list">
          {result.days.map((day) => (
            <ItineraryDayCard key={day.day} day={day} />
          ))}
        </div>

        <div className="itinerary-footer-actions">
          <Link to="/plan" className="btn-secondary">
            {t("itinerary.adjustedInputs")}
          </Link>
        </div>
      </section>
    </div>
  );
};

export default ItineraryResultsPage;


