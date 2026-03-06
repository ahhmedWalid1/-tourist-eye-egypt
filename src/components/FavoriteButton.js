import React from "react";
import { isFavorite, toggleFavorite } from "../utils/favoritesManager";

const FavoriteButton = ({ id }) => {
  const [active, setActive] = React.useState(isFavorite(id));

  const handleClick = (e) => {
    e.stopPropagation();
    e.preventDefault();
    toggleFavorite(id);
    setActive((prev) => !prev);
  };

  return (
    <button
      className={`favorite-button ${active ? "favorite-button-active" : ""}`}
      onClick={handleClick}
      aria-pressed={active}
      aria-label={active ? "Remove from favorites" : "Add to favorites"}
      type="button"
    >
      <span className="favorite-icon">{active ? "★" : "☆"}</span>
    </button>
  );
};

export default FavoriteButton;


