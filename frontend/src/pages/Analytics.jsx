import React from "react";
import {
  BarChart3,
  TrendingUp,
  DollarSign,
  Database,
  BriefcaseBusiness,
  GraduationCap,
  MapPin,
  Users,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

import "../styles/analytics.css";

/* =========================================================
   CURRENCY
========================================================= */

const USD_TO_INR = 83;

/* =========================================================
   DATASET
========================================================= */

const industryData = [
  { name: "Technology", salary: 142500 },
  { name: "Finance", salary: 136800 },
  { name: "Healthcare", salary: 121400 },
  { name: "Consulting", salary: 118900 },
  { name: "Telecommunications", salary: 114700 },
  { name: "Energy", salary: 112300 },
  { name: "Manufacturing", salary: 105600 },
  { name: "Real Estate", salary: 101800 },
  { name: "Transportation", salary: 98400 },
  { name: "Education", salary: 94200 },
];

const experienceData = [
  { level: "0–2 yrs", salary: 68400 },
  { level: "3–5 yrs", salary: 89200 },
  { level: "6–8 yrs", salary: 112700 },
  { level: "9–12 yrs", salary: 138500 },
  { level: "13+ yrs", salary: 164200 },
];

const educationData = [
  { name: "High School", salary: 72800 },
  { name: "Bachelor's", salary: 98400 },
  { name: "Master's", salary: 126700 },
  { name: "PhD", salary: 151900 },
];

const employmentData = [
  { name: "Full-time", percentage: 68 },
  { name: "Contract", percentage: 17 },
  { name: "Part-time", percentage: 9 },
  { name: "Freelance", percentage: 6 },
];

const salaryDistribution = [
  { range: "$40K", usd: 40000, count: 8 },
  { range: "$60K", usd: 60000, count: 17 },
  { range: "$80K", usd: 80000, count: 25 },
  { range: "$100K", usd: 100000, count: 31 },
  { range: "$120K", usd: 120000, count: 38 },
  { range: "$140K", usd: 140000, count: 34 },
  { range: "$160K", usd: 160000, count: 24 },
  { range: "$180K", usd: 180000, count: 16 },
  { range: "$200K+", usd: 200000, count: 9 },
];

const topRoles = [
  {
    role: "AI Architect",
    salary: 178400,
    growth: "+18.4%",
  },
  {
    role: "AI Research Scientist",
    salary: 171200,
    growth: "+16.8%",
  },
  {
    role: "Machine Learning Engineer",
    salary: 158600,
    growth: "+14.2%",
  },
  {
    role: "AI Software Engineer",
    salary: 151900,
    growth: "+12.7%",
  },
  {
    role: "Data Scientist",
    salary: 146300,
    growth: "+11.9%",
  },
];

const locationData = [
  { location: "United States", salary: 148600 },
  { location: "United Kingdom", salary: 121400 },
  { location: "Canada", salary: 112800 },
  { location: "Germany", salary: 109600 },
  { location: "India", salary: 82400 },
];

/* =========================================================
   HELPERS
========================================================= */

const formatUSD = (value) =>
  `$${value.toLocaleString("en-US")}`;

const formatINR = (value) =>
  `₹${Math.round(value * USD_TO_INR).toLocaleString("en-IN")}`;

const SalaryValue = ({
  value,
  className = "",
  usdClassName = "",
  inrClassName = "",
}) => (
  <div className={`salary-value ${className}`}>
    <strong className={usdClassName}>
      {formatUSD(value)}
    </strong>

    <span className={inrClassName}>
      {formatINR(value)}
    </span>
  </div>
);

const maxIndustrySalary = Math.max(
  ...industryData.map((item) => item.salary)
);

const maxExperienceSalary = Math.max(
  ...experienceData.map((item) => item.salary)
);

const maxEducationSalary = Math.max(
  ...educationData.map((item) => item.salary)
);

/* =========================================================
   COMPONENT
========================================================= */

export default function Analytics() {
  return (
    <main className="analytics-page">

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="analytics-hero">

        <div className="analytics-hero-left">

          <div className="analytics-eyebrow">
            <span />
            SALARY MARKET ANALYTICS
          </div>

          <h1>
            Understand the patterns
            <br />
            behind <span>salary.</span>
          </h1>

          <p>
            Explore how industry, experience, education,
            employment type and location influence
            compensation across the dataset.
          </p>

        </div>

        <div className="analytics-hero-meta">

          <div className="hero-meta-icon">
            <BarChart3 size={21} />
          </div>

          <div>
            <strong>Dataset Analytics</strong>
            <span>15 industries analyzed</span>
          </div>

        </div>

      </section>


      {/* =====================================================
          KPI CARDS
      ===================================================== */}

      <section className="analytics-kpis">

        <div className="analytics-kpi-card featured">

          <div className="kpi-icon">
            <DollarSign size={20} />
          </div>

          <div className="kpi-content">

            <span>AVERAGE SALARY</span>

            <SalaryValue value={112480} />

            <small>Across all records</small>

          </div>

          <div className="kpi-trend">
            <TrendingUp size={14} />
            +8.6%
          </div>

        </div>


        <div className="analytics-kpi-card">

          <div className="kpi-icon">
            <BarChart3 size={20} />
          </div>

          <div className="kpi-content">

            <span>MEDIAN SALARY</span>

            <SalaryValue value={104200} />

            <small>Middle salary value</small>

          </div>

        </div>


        <div className="analytics-kpi-card">

          <div className="kpi-icon">
            <TrendingUp size={20} />
          </div>

          <div className="kpi-content">

            <span>HIGHEST SALARY</span>

            <SalaryValue value={205600} />

            <small>Maximum observed value</small>

          </div>

        </div>


        <div className="analytics-kpi-card">

          <div className="kpi-icon">
            <Database size={20} />
          </div>

          <div className="kpi-content">

            <span>DATASET RECORDS</span>

            <strong>15,000+</strong>

            <small>Employment records analyzed</small>

          </div>

        </div>

      </section>


{/* =====================================================
    SALARY DISTRIBUTION
===================================================== */}

<section className="analytics-card distribution-card">

  <div className="analytics-card-header">

    <div>
      <span className="card-number">
        01 / DISTRIBUTION
      </span>

      <h2>Salary distribution</h2>

      <p>
        See how compensation is distributed across the dataset.
      </p>
    </div>

    <div className="analytics-card-icon">
      <BarChart3 size={20} />
    </div>

  </div>


  <div className="distribution-chart">

    {/* Y AXIS */}

    <div className="distribution-y-axis">

      <span>40</span>
      <span>30</span>
      <span>20</span>
      <span>10</span>
      <span>0</span>

    </div>


    {/* CHART */}

    <div className="distribution-chart-area">

      {/* GRID */}

      <div className="distribution-grid">

        <span />
        <span />
        <span />
        <span />
        <span />

      </div>


      {/* BARS */}

      <div className="distribution-bars">

        {salaryDistribution.map((item) => {

          const height = `${(item.count / 40) * 100}%`;

          return (

            <div
              className="distribution-column"
              key={item.range}
            >

              {/* COUNT */}

              <div
  className="distribution-count"
  style={{
    "--bar-ratio": item.count / 40,
  }}
>
  {item.count}
</div>


              {/* BAR */}

              <div className="distribution-bar-wrapper">

                <div
                  className="distribution-bar"
                  style={{ height }}
                />

              </div>


              {/* SALARY CARD */}

              <div className="distribution-salary">

                <div className="distribution-usd">
                  {item.range}
                </div>

                <div className="distribution-inr">
                  {formatINR(item.usd)}
                </div>

              </div>

            </div>

          );

        })}

      </div>


      {/* X AXIS TITLE */}

      <div className="distribution-x-title">
        Average Salary (USD)
      </div>

    </div>

  </div>

</section>
      {/* =====================================================
          INDUSTRY + EXPERIENCE
      ===================================================== */}

      <section className="analytics-two-column">

        {/* INDUSTRY */}

        <div className="analytics-card">

          <div className="analytics-card-header">

            <div>

              <span className="card-number">
                02 / INDUSTRY
              </span>

              <h2>Salary by industry</h2>

              <p>
                Average compensation across major
                industries.
              </p>

            </div>

            <BriefcaseBusiness size={20} />

          </div>


          <div className="horizontal-chart">

            {industryData.map((item) => {

              const width =
                (item.salary / maxIndustrySalary) * 100;

              return (
                <div
                  className="horizontal-row"
                  key={item.name}
                >

                  <div className="horizontal-label">

                    <span>
                      {item.name}
                    </span>

                    <SalaryValue
                      value={item.salary}
                      className="chart-salary"
                    />

                  </div>

                  <div className="horizontal-track">

                    <div
                      className="horizontal-fill"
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


        {/* EXPERIENCE */}

        <div className="analytics-card">

          <div className="analytics-card-header">

            <div>

              <span className="card-number">
                03 / EXPERIENCE
              </span>

              <h2>Experience vs salary</h2>

              <p>
                Average salary progression across
                experience ranges.
              </p>

            </div>

            <TrendingUp size={20} />

          </div>


          <div className="experience-chart">

            {experienceData.map((item) => {

              const width =
                (item.salary / maxExperienceSalary) * 100;

              return (
                <div
                  className="experience-row"
                  key={item.level}
                >

                  <div className="experience-label">

                    <span>
                      {item.level}
                    </span>

                    <SalaryValue
                      value={item.salary}
                      className="chart-salary"
                    />

                  </div>

                  <div className="experience-track">

                    <div
                      className="experience-fill"
                      style={{
                        width: `${width}%`,
                      }}
                    />

                  </div>

                </div>
              );
            })}

          </div>


          <div className="chart-insight">

            <Sparkles size={17} />

            <span>
              Salary increases consistently with
              professional experience.
            </span>

          </div>

        </div>

      </section>


      {/* =====================================================
          EDUCATION + EMPLOYMENT
      ===================================================== */}

      <section className="analytics-two-column">

        {/* EDUCATION */}

        <div className="analytics-card">

          <div className="analytics-card-header">

            <div>

              <span className="card-number">
                04 / EDUCATION
              </span>

              <h2>Education impact</h2>

              <p>
                Average compensation by education level.
              </p>

            </div>

            <GraduationCap size={20} />

          </div>


          <div className="education-list">

            {educationData.map((item) => {

              const width =
                (item.salary / maxEducationSalary) * 100;

              return (
                <div
                  className="education-item"
                  key={item.name}
                >

                  <div className="education-top">

                    <span>
                      {item.name}
                    </span>

                    <SalaryValue
                      value={item.salary}
                      className="chart-salary"
                    />

                  </div>

                  <div className="education-track">

                    <div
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


        {/* EMPLOYMENT */}

        <div className="analytics-card">

          <div className="analytics-card-header">

            <div>

              <span className="card-number">
                05 / EMPLOYMENT
              </span>

              <h2>Employment type</h2>

              <p>
                Distribution of employment arrangements.
              </p>

            </div>

            <Users size={20} />

          </div>


          <div className="employment-content">

            <div className="employment-ring">

              <div className="employment-ring-inner">

                <strong>68%</strong>

                <span>
                  Full-time
                </span>

              </div>

            </div>


            <div className="employment-list">

              {employmentData.map((item) => (

                <div
                  className="employment-row"
                  key={item.name}
                >

                  <div>

                    <span className="employment-dot" />

                    {item.name}

                  </div>

                  <strong>
                    {item.percentage}%
                  </strong>

                </div>

              ))}

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          TOP ROLES
      ===================================================== */}

      <section className="analytics-card top-roles-card">

        <div className="analytics-card-header">

          <div>

            <span className="card-number">
              06 / JOB ROLES
            </span>

            <h2>Highest-paying job roles</h2>

            <p>
              Roles with the strongest average
              compensation in the dataset.
            </p>

          </div>

          <ArrowUpRight size={20} />

        </div>


        <div className="roles-table">

          <div className="roles-table-head">

            <span>ROLE</span>

            <span>AVERAGE SALARY</span>

            <span>GROWTH</span>

          </div>


          {topRoles.map((item, index) => (

            <div
              className="role-row"
              key={item.role}
            >

              <div className="role-name">

                <span className="role-rank">
                  0{index + 1}
                </span>

                <BriefcaseBusiness size={17} />

                <strong>
                  {item.role}
                </strong>

              </div>


              <SalaryValue
                value={item.salary}
                className="role-salary-value"
              />


              <span className="role-growth">

                <TrendingUp size={14} />

                {item.growth}

              </span>

            </div>

          ))}

        </div>

      </section>


      {/* =====================================================
          LOCATION
      ===================================================== */}

      <section className="analytics-card location-card">

        <div className="analytics-card-header">

          <div>

            <span className="card-number">
              07 / LOCATION
            </span>

            <h2>Salary by location</h2>

            <p>
              Geographic differences in average
              compensation.
            </p>

          </div>

          <MapPin size={20} />

        </div>


        <div className="location-grid">

          {locationData.map((item, index) => (

            <div
              className="location-item"
              key={item.location}
            >

              <div className="location-number">
                0{index + 1}
              </div>


              <div className="location-main">

                <div className="location-title">

                  <MapPin size={15} />

                  <strong>
                    {item.location}
                  </strong>

                </div>

                <span>
                  Average salary
                </span>

              </div>


              <SalaryValue
                value={item.salary}
                className="location-salary-value"
              />

            </div>

          ))}

        </div>

      </section>


      {/* =====================================================
          FINAL INSIGHT
      ===================================================== */}

      <section className="analytics-insight-banner">

        <div className="insight-icon">
          <Sparkles size={22} />
        </div>

        <div>

          <span>
            KEY DATASET INSIGHT
          </span>

          <h3>
            Experience, education and industry
            strongly influence salary outcomes.
          </h3>

          <p>
            SalaryAI uses these structured employment
            characteristics as signals for machine-learning
            based salary prediction.
          </p>

        </div>

      </section>


      {/* =====================================================
          FOOTER NOTE
      ===================================================== */}

      <div className="analytics-footer-note">

        <Database size={15} />

        <span>
          Analytics are derived from the structured
          employment and compensation dataset used by SalaryAI.
          Currency conversion shown at 1 USD = ₹83.
        </span>

      </div>

    </main>
  );
}