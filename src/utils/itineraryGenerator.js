import { attractions } from "../mockData/attractions";
import { hotels } from "../mockData/hotels";
import { restaurants } from "../mockData/restaurants";

const popularityWeight = {
  top: 1.0,
  popular: 0.6,
  hidden: 0.3,
};

const pickBudgetTier = (budgetPerNight) => {
  if (budgetPerNight <= 1200) return "budget";
  if (budgetPerNight <= 2000) return "mid";
  return "high";
};

export const generateItinerary = (criteria) => {
  const {
    days,
    budget,
    tripType,
    governorates,
    travelers,
    startDate,
  } = criteria;

  const selectedGovs =
    governorates && governorates.length ? governorates : ["cairo", "giza"];

  const filteredAttractions = attractions
    .filter((a) => selectedGovs.includes(a.governorateId))
    .filter((a) => {
      if (!tripType || tripType === "mixed") return true;
      if (tripType === "culture") return a.type === "cultural";
      if (tripType === "relaxation") return a.type === "relaxation" || a.type === "viewpoint";
      if (tripType === "adventure") return a.type === "adventure";
      if (tripType === "shopping") return a.type === "shopping";
      return true;
    })
    .map((a) => {
      const score =
        a.rating + (popularityWeight[a.popularity] || 0.4) * 0.8;
      return { ...a, _score: score };
    })
    .sort((a, b) => b._score - a._score);

  const dailyHoursLimit = 8;
  const itineraryDays = [];
  let attractionIndex = 0;
  let totalCost = 0;

  const budgetPerNight = days > 0 ? budget / days : budget;
  const tier = pickBudgetTier(budgetPerNight);

  const govHotels = hotels.filter((h) => selectedGovs.includes(h.governorateId));
  const pickHotelForGov = (govId) => {
    const byTier = govHotels.filter(
      (h) => h.governorateId === govId && h.tier === tier
    );
    if (byTier.length) return byTier[0];
    const anyGov = govHotels.filter((h) => h.governorateId === govId);
    return anyGov[0] || govHotels[0] || null;
  };

  const pickRestaurantsForGov = (govId) =>
    restaurants
      .filter((r) => r.governorateId === govId)
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 3);

  const govPerDay = selectedGovs.length
    ? selectedGovs[Math.min(selectedGovs.length - 1, 0)]
    : "cairo";

  for (let day = 1; day <= days; day += 1) {
    let usedHours = 0;
    const activities = [];
    const govId =
      selectedGovs.length === 1
        ? selectedGovs[0]
        : selectedGovs[(day - 1) % selectedGovs.length] || govPerDay;

    while (
      attractionIndex < filteredAttractions.length &&
      usedHours + filteredAttractions[attractionIndex].durationHours <=
        dailyHoursLimit
    ) {
      const a = filteredAttractions[attractionIndex];
      activities.push({
        ...a,
        timeOfDay:
          usedHours === 0
            ? "morning"
            : usedHours < 4
            ? "afternoon"
            : "evening",
      });
      usedHours += a.durationHours;
      totalCost += a.cost * travelers;
      attractionIndex += 1;
    }

    const diningOptions = pickRestaurantsForGov(govId);
    const lunch = diningOptions[0] || null;
    const dinner = diningOptions[1] || diningOptions[0] || null;

    if (lunch) totalCost += lunch.cost * travelers;
    if (dinner && dinner !== lunch) totalCost += dinner.cost * travelers;

    const accommodation = pickHotelForGov(govId);
    if (accommodation) {
      totalCost += accommodation.costPerNight * travelers;
    }

    const transportation =
      day > 1 &&
      selectedGovs.length > 1 &&
      selectedGovs[(day - 2) % selectedGovs.length] !== govId
        ? {
            type: "inter-city transfer",
            from: selectedGovs[(day - 2) % selectedGovs.length],
            to: govId,
            estimatedCost: 500 * travelers,
          }
        : null;

    if (transportation) {
      totalCost += transportation.estimatedCost;
    }

    const dailyCostEstimate = activities.reduce(
      (sum, a) => sum + a.cost * travelers,
      0
    );

    itineraryDays.push({
      day,
      date: startDate
        ? new Date(
            new Date(startDate).getTime() + (day - 1) * 24 * 60 * 60 * 1000
          ).toISOString()
        : null,
      governorateId: govId,
      activities,
      dining: { lunch, dinner },
      accommodation,
      transportation,
      dailyCost: dailyCostEstimate,
    });
  }

  const perPerson = travelers > 0 ? totalCost / travelers : totalCost;

  return {
    days: itineraryDays,
    summary: {
      totalCost: Math.round(totalCost),
      perPerson: Math.round(perPerson),
      travelers,
      days,
    },
  };
};


