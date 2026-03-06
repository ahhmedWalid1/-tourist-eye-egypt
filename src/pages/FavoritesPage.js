import React from "react";
import { Helmet } from "react-helmet";
import { useTranslation } from "react-i18next";
import { getFavorites } from "../utils/favoritesManager";
import { attractions } from "../mockData/attractions";
import { hotels } from "../mockData/hotels";
import { restaurants } from "../mockData/restaurants";
import AttractionCard from "../components/AttractionCard";
import HotelCard from "../components/HotelCard";
import RestaurantCard from "../components/RestaurantCard";

const FavoritesPage = () => {
  const { t } = useTranslation();
  const [favorites, setFavorites] = React.useState(getFavorites());

  React.useEffect(() => {
    const handler = () => setFavorites(getFavorites());
    window.addEventListener("storage", handler);
    return () => window.removeEventListener("storage", handler);
  }, []);

  const favAttractions = attractions.filter((a) =>
    favorites.includes(a.id)
  );
  const favHotels = hotels.filter((h) => favorites.includes(h.id));
  const favRestaurants = restaurants.filter((r) =>
    favorites.includes(r.id)
  );

  const empty =
    favAttractions.length === 0 &&
    favHotels.length === 0 &&
    favRestaurants.length === 0;

  return (
    <div className="page">
      <Helmet>
        <title>{t("favorites.title")} – Tourist Eye</title>
      </Helmet>
      <section className="section">
        <header className="section-header">
          <h1>{t("favorites.title")}</h1>
          <p>{t("favorites.description")}</p>
        </header>

        {empty && (
          <p>{t("favorites.empty")}</p>
        )}

        {favAttractions.length > 0 && (
          <>
            <h2>{t("favorites.attractions")}</h2>
            <div className="grid grid-3">
              {favAttractions.map((a) => (
                <AttractionCard key={a.id} attraction={a} />
              ))}
            </div>
          </>
        )}

        {favHotels.length > 0 && (
          <>
            <h2>{t("favorites.hotels")}</h2>
            <div className="grid grid-3">
              {favHotels.map((h) => (
                <HotelCard key={h.id} hotel={h} />
              ))}
            </div>
          </>
        )}

        {favRestaurants.length > 0 && (
          <>
            <h2>{t("favorites.restaurants")}</h2>
            <div className="grid grid-3">
              {favRestaurants.map((r) => (
                <RestaurantCard key={r.id} restaurant={r} />
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  );
};

export default FavoritesPage;


