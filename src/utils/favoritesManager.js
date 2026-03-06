const STORAGE_KEY = "tourist-eye-favorites";

export const getFavorites = () => {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

export const isFavorite = (id) => {
  const favs = getFavorites();
  return favs.includes(id);
};

export const toggleFavorite = (id) => {
  if (typeof window === "undefined") return [];
  const favs = getFavorites();
  const exists = favs.includes(id);
  const next = exists ? favs.filter((x) => x !== id) : [...favs, id];
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
  return next;
};


