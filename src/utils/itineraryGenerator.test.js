import { generateItinerary } from "./itineraryGenerator";

describe("generateItinerary", () => {
  it("distributes attractions across the requested number of days", () => {
    const res = generateItinerary({
      days: 3,
      budget: 15000,
      tripType: "mixed",
      travelers: 2,
      startDate: "",
      governorates: ["cairo", "giza"],
    });

    expect(res.days).toHaveLength(3);
    const totalActivities = res.days.reduce(
      (sum, d) => sum + d.activities.length,
      0
    );
    expect(totalActivities).toBeGreaterThan(0);
    expect(res.summary.totalCost).toBeGreaterThan(0);
  });
});


