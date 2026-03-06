import Fuse from "fuse.js";
import { attractions } from "../mockData/attractions";
import { hotels } from "../mockData/hotels";
import { restaurants } from "../mockData/restaurants";

let fuseInstance = null;

const buildIndex = () => {
  const dataset = [
    ...attractions.map((a) => ({ ...a, _type: "attraction" })),
    ...hotels.map((h) => ({ ...h, _type: "hotel" })),
    ...restaurants.map((r) => ({ ...r, _type: "restaurant" })),
  ];

  const options = {
    includeScore: true,
    threshold: 0.35,
    keys: ["name", "nameAr", "governorate", "description", "descriptionAr"],
  };

  fuseInstance = new Fuse(dataset, options);
};

export const searchAll = (query) => {
  if (!query || query.trim() === "") return [];
  if (!fuseInstance) buildIndex();
  const raw = fuseInstance.search(query.trim());
  return raw.slice(0, 20).map((r) => r.item);
};


