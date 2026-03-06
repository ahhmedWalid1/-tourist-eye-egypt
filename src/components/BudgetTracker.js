import React from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

const BudgetTracker = ({ plannedBudget, totalCost, perPerson }) => {
  if (!totalCost && !plannedBudget) return null;

  const { t } = useTranslation();

  const safeBudget = plannedBudget || totalCost;
  const ratio = safeBudget ? Math.min(1.4, totalCost / safeBudget) : 1;
  const percent = Math.round(Math.min(1, ratio) * 100);
  const overBudget = totalCost > safeBudget;

  return (
    <motion.section
      className="budget-tracker"
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="budget-header">
        <h3>{t("budget.overviewTitle")}</h3>
        {plannedBudget && (
          <span className="budget-tag">
            {t("budget.plannedLabel")}: {plannedBudget.toLocaleString()} EGP
          </span>
        )}
      </div>
      <div className="budget-numbers">
        <div>
          <div className="budget-label">{t("budget.estimatedTotal")}</div>
          <div className="budget-value">
            {totalCost.toLocaleString()} <span>EGP</span>
          </div>
        </div>
        {perPerson != null && (
          <div>
            <div className="budget-label">{t("budget.perPerson")}</div>
            <div className="budget-value">
              {perPerson.toLocaleString()} <span>EGP</span>
            </div>
          </div>
        )}
      </div>
      <div className={`budget-bar ${overBudget ? "budget-bar-over" : ""}`}>
        <div className="budget-bar-track">
          <div
            className="budget-bar-fill"
            style={{ width: `${Math.min(100, percent)}%` }}
          />
        </div>
        <div className="budget-bar-footer">
          <span>
            {t("budget.percentOfBudget", {
              percent,
            })}
          </span>
          {overBudget && (
            <span className="budget-warning">
              {t("budget.overBudgetHint")}
            </span>
          )}
        </div>
      </div>
    </motion.section>
  );
};

export default BudgetTracker;


