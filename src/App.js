import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Helmet } from "react-helmet";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import DestinationsPage from "./pages/DestinationsPage";
import GovernorateDetailsPage from "./pages/GovernorateDetailsPage";
import AttractionDetailsPage from "./pages/AttractionDetailsPage";
import HotelDetailsPage from "./pages/HotelDetailsPage";
import RestaurantDetailsPage from "./pages/RestaurantDetailsPage";
import ExplorerPage from "./pages/ExplorerPage";
import MapExplorerPage from "./pages/MapExplorerPage";
import FavoritesPage from "./pages/FavoritesPage";
import PlanTripPage from "./pages/PlanTripPage";
import ItineraryResultsPage from "./pages/ItineraryResultsPage";
import SignInPage from "./pages/SignInPage";
import RegisterPage from "./pages/RegisterPage";

const pageVariants = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
};

const AppContent = () => {
  const location = useLocation();
  const { t, i18n } = useTranslation();

  const dir = i18n.language === "ar" ? "rtl" : "ltr";

  React.useEffect(() => {
    document.documentElement.lang = i18n.language;
    document.documentElement.dir = dir;
  }, [i18n.language, dir]);

  return (
    <div className={`app-root app-root-${dir}`}>
      <Helmet>
        <title>{`${t("appName")} – ${t("tagline")}`}</title>
      </Helmet>
      <Navbar />
      <main className="app-main">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            <Routes location={location}>
              <Route path="/" element={<HomePage />} />
              <Route path="/destinations" element={<DestinationsPage />} />
              <Route path="/destinations/:governorateId" element={<GovernorateDetailsPage />} />
              <Route path="/attractions/:id" element={<AttractionDetailsPage />} />
              <Route path="/hotels/:id" element={<HotelDetailsPage />} />
              <Route path="/restaurants/:id" element={<RestaurantDetailsPage />} />
              <Route path="/explorer" element={<ExplorerPage />} />
              <Route path="/map" element={<MapExplorerPage />} />
              <Route path="/favorites" element={<FavoritesPage />} />
              <Route path="/plan" element={<PlanTripPage />} />
              <Route path="/results" element={<ItineraryResultsPage />} />
              <Route path="/signin" element={<SignInPage />} />
              <Route path="/register" element={<RegisterPage />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
};

export default AppContent;


