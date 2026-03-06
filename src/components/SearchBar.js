import React from "react";
import { useTranslation } from "react-i18next";

const SearchBar = ({ value, onChange, placeholder }) => {
  const { t } = useTranslation();
  return (
    <div className="search-bar">
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label={t("explorer.placeholder")}
        placeholder={
          placeholder || t("explorer.placeholder")
        }
      />
    </div>
  );
};

export default SearchBar;


