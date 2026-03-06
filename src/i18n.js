import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { resources } from "./utils/translations";

const savedLng = localStorage.getItem("tourist-eye-lang");

i18n.use(initReactI18next).init({
  resources,
  lng: savedLng || "en",
  fallbackLng: "en",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;


