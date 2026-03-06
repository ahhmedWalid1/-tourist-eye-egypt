import React from "react";
import { useLocation } from "react-router-dom";
import { Helmet } from "react-helmet";
import { useTranslation } from "react-i18next";
import { searchAll } from "../utils/searchEngine";
import AttractionCard from "../components/AttractionCard";
import HotelCard from "../components/HotelCard";
import RestaurantCard from "../components/RestaurantCard";

const ExplorerPage = () => {
  const location = useLocation();
  const { t } = useTranslation();
  const params = new URLSearchParams(location.search);
  const q = params.get("q") || "";
  const [query, setQuery] = React.useState(q);
  const [results, setResults] = React.useState(() => searchAll(q));

  React.useEffect(() => {
    setResults(searchAll(query));
  }, [query]);

  return (
    <div className="page">
      <Helmet>
        <title>Explorer – Tourist Eye</title>
      </Helmet>
      <section className="section">
        <header className="section-header">
          <h1>{t("explorer.title")}</h1>
          <p>{t("explorer.description")}</p>
        </header>
        <div className="explorer-search">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("explorer.placeholder")}
          />
        </div>
        <div className="explorer-results">
          {results.length === 0 && (
            <p>{t("explorer.empty")}</p>
          )}
          <div className="grid grid-3">
            {results.map((item) => {
              if (item._type === "hotel") {
                return <HotelCard key={item.id} hotel={item} />;
              }
              if (item._type === "restaurant") {
                return <RestaurantCard key={item.id} restaurant={item} />;
              }
              return <AttractionCard key={item.id} attraction={item} />;
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ExplorerPage;


