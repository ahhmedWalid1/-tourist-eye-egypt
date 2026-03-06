import React from "react";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet";
import { useTranslation } from "react-i18next";
import { governorates } from "../mockData/governorates";

const PlanTripPage = () => {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const [form, setForm] = React.useState({
    days: 3,
    budget: 15000,
    tripType: "mixed",
    governorates: ["cairo", "giza"],
    travelers: 2,
    startDate: "",
  });
  const [error, setError] = React.useState("");

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleGovToggle = (id) => {
    setForm((prev) => {
      const exists = prev.governorates.includes(id);
      const nextGovs = exists
        ? prev.governorates.filter((g) => g !== id)
        : [...prev.governorates, id];
      return { ...prev, governorates: nextGovs };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      !form.days ||
      form.days < 1 ||
      !form.travelers ||
      form.travelers < 1 ||
      !form.budget ||
      form.budget < 1000 ||
      !form.governorates.length
    ) {
      setError(t("errors.invalidPlanner"));
      return;
    }
    setError("");
    const params = new URLSearchParams();
    params.set("days", String(form.days));
    params.set("budget", String(form.budget));
    params.set("tripType", form.tripType);
    params.set("travelers", String(form.travelers));
    if (form.startDate) params.set("startDate", form.startDate);
    if (form.governorates.length) {
      params.set("govs", form.governorates.join(","));
    }
    navigate(`/results?${params.toString()}`);
  };

  return (
    <div className="page">
      <Helmet>
        <title>{t("planner.title")} – Tourist Eye</title>
      </Helmet>
      <section className="section">
        <header className="section-header">
          <h1>{t("planner.title")}</h1>
          <p>{t("planner.subtitle")}</p>
        </header>

        <form className="planner-form" onSubmit={handleSubmit}>
          <div className="planner-grid">
            <label>
              <span>{t("planner.days")}</span>
              <input
                type="number"
                min="1"
                max="21"
                value={form.days}
                onChange={(e) =>
                  handleChange("days", Number(e.target.value) || 1)
                }
              />
            </label>
            <label>
              <span>{t("planner.budget")}</span>
              <input
                type="number"
                min="1000"
                value={form.budget}
                onChange={(e) =>
                  handleChange("budget", Number(e.target.value) || 0)
                }
              />
            </label>
            <label>
              <span>{t("planner.travelers")}</span>
              <input
                type="number"
                min="1"
                max="10"
                value={form.travelers}
                onChange={(e) =>
                  handleChange("travelers", Number(e.target.value) || 1)
                }
              />
            </label>
            <label>
              <span>{t("planner.tripType")}</span>
              <select
                value={form.tripType}
                onChange={(e) => handleChange("tripType", e.target.value)}
              >
                <option value="mixed">
                  {i18n.language === "ar" ? "برنامج متنوع" : "Mixed highlights"}
                </option>
                <option value="culture">
                  {i18n.language === "ar"
                    ? "ثقافة وتاريخ"
                    : "Culture & history"}
                </option>
                <option value="relaxation">
                  {i18n.language === "ar" ? "استرخاء" : "Relaxation"}
                </option>
                <option value="adventure">
                  {i18n.language === "ar" ? "مغامرة" : "Adventure"}
                </option>
                <option value="shopping">
                  {i18n.language === "ar" ? "تسوق" : "Shopping"}
                </option>
              </select>
            </label>
            <label>
              <span>{t("planner.startDate")}</span>
              <input
                type="date"
                value={form.startDate}
                onChange={(e) => handleChange("startDate", e.target.value)}
              />
            </label>
          </div>

          <div className="planner-governorates">
            <span>{t("planner.governorates")}</span>
            <div className="chip-row">
              {governorates.map((gov) => {
                const active = form.governorates.includes(gov.id);
                return (
                  <button
                    type="button"
                    key={gov.id}
                    className={`chip ${active ? "chip-active" : ""}`}
                    onClick={() => handleGovToggle(gov.id)}
                  >
                    {i18n.language === "ar" && gov.nameAr ? gov.nameAr : gov.name}
                  </button>
                );
              })}
            </div>
          </div>

          {error && <p className="planner-error">{error}</p>}

          <div className="planner-footer">
            <button type="submit" className="btn-primary">
              {t("planner.generate")}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
};

export default PlanTripPage;


