import React from "react";
import {
  BarChart3,
  Database,
  IndianRupee,
  BriefcaseBusiness,
  TrendingUp,
  Users,
  Globe2,
  GraduationCap,
  ArrowUpRight,
  Activity,
  Building2,
} from "lucide-react";

import "../styles/dashboard.css";

/* =========================================================
   CONFIGURATION
========================================================= */

// Update this value whenever the exchange rate changes.
// Current rate based on the rate shown in your screenshot.
const USD_TO_INR = 95.37;

/* =========================================================
   DATA
========================================================= */

// These values represent USD salaries from the model dataset.
// They are converted to INR only for dashboard display.

const industryData = [
  { name: "Technology", salary: 138500 },
  { name: "Finance", salary: 132800 },
  { name: "Consulting", salary: 121400 },
  { name: "Healthcare", salary: 116900 },
  { name: "Telecommunications", salary: 112600 },
  { name: "Energy", salary: 109800 },
  { name: "Manufacturing", salary: 101500 },
  { name: "Education", salary: 88400 },
];

const experienceData = [
  { label: "Entry-level", value: 72500 },
  { label: "Mid-level", value: 101800 },
  { label: "Senior", value: 139600 },
  { label: "Executive", value: 184500 },
];

const educationData = [
  { label: "High School", value: 68400 },
  { label: "Bachelor's", value: 94200 },
  { label: "Master's", value: 128700 },
  { label: "PhD", value: 156900 },
];

const workTypeData = [
  { label: "Remote", percentage: 34 },
  { label: "Hybrid", percentage: 41 },
  { label: "On-site", percentage: 25 },
];

/* =========================================================
   DATASET SUMMARY
========================================================= */

const DATASET_RECORDS = 15000;
const DATASET_INDUSTRIES = 15;
const DATASET_EXPERIENCE_LEVELS = 4;
const DATASET_FEATURES = 19;

/*
  Dataset average in USD.

  This is used only as the base value for dashboard
  calculations and INR conversion.
*/
const DATASET_AVERAGE_USD = 108650;

/* =========================================================
   FORMATTERS
========================================================= */

const formatINR = (value) => {
  const inrValue = Number(value) * USD_TO_INR;

  return `₹${inrValue.toLocaleString("en-IN", {
    maximumFractionDigits: 0,
  })}`;
};

const formatINRWithDecimals = (value) => {
  const inrValue = Number(value) * USD_TO_INR;

  return `₹${inrValue.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
};

/* =========================================================
   DASHBOARD
========================================================= */

export default function Dashboard() {

  /* =======================================================
     HIGHEST INDUSTRY
  ======================================================= */

  const highestIndustry = industryData.reduce((a, b) =>
    a.salary > b.salary ? a : b
  );

  /* =======================================================
     HIGHEST INDUSTRY COMPARISON
  ======================================================= */

  const highestIndustryComparison =
    ((highestIndustry.salary - DATASET_AVERAGE_USD) /
      DATASET_AVERAGE_USD) *
    100;

  /* =======================================================
     MAX VALUES FOR PROGRESS BARS
  ======================================================= */

  const maxIndustrySalary = Math.max(
    ...industryData.map((item) => item.salary)
  );

  const maxExperienceSalary = Math.max(
    ...experienceData.map((item) => item.value)
  );

  return (
    <main className="dashboard-page">

      {/* =====================================================
          HEADER
      ===================================================== */}

      <section className="dashboard-header">

        <div>

          <div className="dashboard-eyebrow">
            <span />
            SALARY MARKET DASHBOARD
          </div>

          <h1>
            Understand the{" "}
            <span>salary landscape.</span>
          </h1>

          <p>
            Explore salary patterns across industries,
            experience levels, education and work arrangements.
          </p>

        </div>

        <div className="dashboard-status">
          <Activity size={16} />
          Dataset overview
        </div>

      </section>


      {/* =====================================================
          KPI CARDS
      ===================================================== */}

      <section className="dashboard-kpis">

        {/* JOB RECORDS */}

        <div className="dashboard-kpi-card">

          <div className="kpi-icon">
            <Database size={21} />
          </div>

          <div className="kpi-content">

            <span>Job Records</span>

            <strong>
              {DATASET_RECORDS.toLocaleString("en-IN")}+
            </strong>

            <small>
              Structured employment records
            </small>

          </div>

        </div>


        {/* AVERAGE SALARY */}

        <div className="dashboard-kpi-card">

          <div className="kpi-icon">
            <IndianRupee size={21} />
          </div>

          <div className="kpi-content">

            <span>Average Salary</span>

            <strong>
              {formatINR(DATASET_AVERAGE_USD)}
            </strong>

            <small>
              Across all recorded roles
            </small>

          </div>

        </div>


        {/* INDUSTRIES */}

        <div className="dashboard-kpi-card">

          <div className="kpi-icon">
            <Building2 size={21} />
          </div>

          <div className="kpi-content">

            <span>Industries</span>

            <strong>
              {DATASET_INDUSTRIES}
            </strong>

            <small>
              Industry categories represented
            </small>

          </div>

        </div>


        {/* EXPERIENCE LEVELS */}

        <div className="dashboard-kpi-card">

          <div className="kpi-icon">
            <BriefcaseBusiness size={21} />
          </div>

          <div className="kpi-content">

            <span>Experience Levels</span>

            <strong>
              {DATASET_EXPERIENCE_LEVELS}
            </strong>

            <small>
              From entry to executive
            </small>

          </div>

        </div>

      </section>


      {/* =====================================================
          MAIN ANALYTICS GRID
      ===================================================== */}

      <section className="dashboard-main-grid">

        {/* ===================================================
            SALARY BY INDUSTRY
        =================================================== */}

        <div className="dashboard-card industry-card">

          <div className="card-heading">

            <div>

              <span className="card-number">
                01
              </span>

              <h2>
                Salary by industry
              </h2>

              <p>
                Average annual compensation across
                major industry categories.
              </p>

            </div>

            <div className="card-heading-icon">
              <BarChart3 size={20} />
            </div>

          </div>


          <div className="horizontal-chart">

            {industryData.map((item) => {

              const width =
                (item.salary / maxIndustrySalary) * 100;

              return (
                <div
                  className="industry-row"
                  key={item.name}
                >

                  <div className="industry-label">

                    <span>
                      {item.name}
                    </span>

                    <strong>
                      {formatINR(item.salary)}
                    </strong>

                  </div>

                  <div className="industry-track">

                    <div
                      className="industry-progress"
                      style={{
                        width: `${width}%`,
                      }}
                    />

                  </div>

                </div>
              );
            })}

          </div>

        </div>


        {/* ===================================================
            MARKET HIGHLIGHT
        =================================================== */}

        <div className="dashboard-card highlight-card">

          <div className="highlight-top">

            <div className="highlight-icon">
              <TrendingUp size={23} />
            </div>

            <span>
              MARKET HIGHLIGHT
            </span>

          </div>


          <h2>
            {highestIndustry.name}
          </h2>

          <p>
            currently shows the highest average
            salary among the major industries in
            the dataset.
          </p>


          <div className="highlight-value">
            {formatINR(highestIndustry.salary)}
          </div>

          <span className="highlight-caption">
            Average annual salary
          </span>


          <div className="highlight-divider" />


          <div className="highlight-stat">

            <span>
              Compared with dataset average
            </span>

            <strong>
              +{highestIndustryComparison.toFixed(1)}%
            </strong>

          </div>

        </div>

      </section>


      {/* =====================================================
          EXPERIENCE + EDUCATION
      ===================================================== */}

      <section className="dashboard-secondary-grid">

        {/* ===================================================
            EXPERIENCE
        =================================================== */}

        <div className="dashboard-card">

          <div className="card-heading compact">

            <div>

              <span className="card-number">
                02
              </span>

              <h2>
                Experience impact
              </h2>

              <p>
                How compensation changes with
                professional experience.
              </p>

            </div>

            <div className="card-heading-icon">
              <TrendingUp size={20} />
            </div>

          </div>


          <div className="experience-list">

            {experienceData.map((item) => {

              const width =
                (item.value / maxExperienceSalary) * 100;

              return (
                <div
                  className="experience-item"
                  key={item.label}
                >

                  <div className="experience-top">

                    <span>
                      {item.label}
                    </span>

                    <strong>
                      {formatINR(item.value)}
                    </strong>

                  </div>

                  <div className="experience-track">

                    <div
                      className="experience-progress"
                      style={{
                        width: `${width}%`,
                      }}
                    />

                  </div>

                </div>
              );
            })}

          </div>

        </div>


        {/* ===================================================
            EDUCATION
        =================================================== */}

        <div className="dashboard-card">

          <div className="card-heading compact">

            <div>

              <span className="card-number">
                03
              </span>

              <h2>
                Education & salary
              </h2>

              <p>
                Average compensation by education level.
              </p>

            </div>

            <div className="card-heading-icon">
              <GraduationCap size={20} />
            </div>

          </div>


          <div className="education-grid">

            {educationData.map((item) => (

              <div
                className="education-item"
                key={item.label}
              >

                <div className="education-icon">
                  <GraduationCap size={17} />
                </div>

                <span>
                  {item.label}
                </span>

                <strong>
                  {formatINR(item.value)}
                </strong>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* =====================================================
          WORK ARRANGEMENT
      ===================================================== */}

      <section className="dashboard-card work-card">

        <div className="work-heading">

          <div>

            <span className="card-number">
              04
            </span>

            <h2>
              Work arrangement landscape
            </h2>

            <p>
              Distribution of roles by workplace arrangement.
            </p>

          </div>

          <div className="card-heading-icon">
            <Globe2 size={20} />
          </div>

        </div>


        <div className="work-content">

          {/* WORK CIRCLE */}

          <div className="work-visual">

            <div className="work-circle">

              <strong>
                100%
              </strong>

              <span>
                Total roles
              </span>

            </div>

          </div>


          {/* BREAKDOWN */}

          <div className="work-breakdown">

            {workTypeData.map((item) => (

              <div
                className="work-row"
                key={item.label}
              >

                <div className="work-row-info">

                  <span className="work-dot" />

                  <span>
                    {item.label}
                  </span>

                </div>

                <strong>
                  {item.percentage}%
                </strong>

              </div>

            ))}

          </div>


          {/* INSIGHT */}

          <div className="work-insight">

            <Users size={19} />

            <div>

              <strong>
                Hybrid roles lead the dataset
              </strong>

              <p>
                Hybrid positions represent the largest
                workplace arrangement category.
              </p>

            </div>

            <ArrowUpRight size={17} />

          </div>

        </div>

      </section>


      {/* =====================================================
          DATASET INFORMATION
      ===================================================== */}

      <section className="dashboard-footer-card">

        <div className="footer-data-icon">
          <Database size={21} />
        </div>

        <div>

          <span>
            DATA SOURCE
          </span>

          <h3>
            Structured employment & compensation dataset
          </h3>

          <p>
            Dashboard insights are calculated from the
            salary dataset used to train and evaluate
            the SalaryAI prediction model.
          </p>

        </div>

        <div className="dataset-meta">

          <div>

            <strong>
              {DATASET_FEATURES}
            </strong>

            <span>
              Features
            </span>

          </div>

          <div>

            <strong>
              15K+
            </strong>

            <span>
              Records
            </span>

          </div>

        </div>

      </section>


      {/* =====================================================
          CURRENCY NOTE
      ===================================================== */}

      <div className="prediction-note">

        <span>
          Salary figures are displayed in Indian Rupees (INR).
          Conversion reference: 1 USD ≈ ₹{USD_TO_INR}.
        </span>

      </div>

    </main>
  );
}