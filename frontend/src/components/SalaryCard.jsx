import React from "react";

export default function SalaryCard({ salary, salaryInr }) {
  if (salary == null) return null;

  return (
    <div className="salary-card">
      
      <div className="eyebrow">
        Predicted Annual Salary
      </div>

      <div className="salary-value">
        $ {Number(salary).toLocaleString("en-US", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })}
      </div>

      <div className="salary-inr">
        ₹ {Number(salaryInr || 0).toLocaleString("en-IN", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })}
      </div>

      <div className="salary-note">
        Estimated by the trained Random Forest regression model
      </div>

    </div>
  );
}