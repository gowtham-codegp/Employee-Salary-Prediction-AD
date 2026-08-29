import React from "react";
import {
  BrainCircuit,
  BarChart3,
  Target,
  Database,
  Layers3,
  TrendingUp,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  GitBranch,
  Activity,
} from "lucide-react";

import "../styles/insights.css";

const features = [
  { name: "Years of Experience", value: 92 },
  { name: "Job Title", value: 86 },
  { name: "Industry", value: 78 },
  { name: "Education Level", value: 71 },
  { name: "Company Location", value: 64 },
  { name: "Employee Residence", value: 58 },
  { name: "Employment Type", value: 43 },
  { name: "Work Type", value: 37 },
];

const pipeline = [
  {
    number: "01",
    icon: Database,
    title: "Input data",
    text: "Job and employment characteristics are collected from the prediction form.",
  },
  {
    number: "02",
    icon: Layers3,
    title: "Feature processing",
    text: "Categorical and numerical information is transformed into model-ready features.",
  },
  {
    number: "03",
    icon: BrainCircuit,
    title: "ML model",
    text: "The trained regression model learns salary patterns from employment data.",
  },
  {
    number: "04",
    icon: Target,
    title: "Salary prediction",
    text: "The model produces an estimated annual compensation value.",
  },
];

export default function ModelInsights() {
  return (
    <main className="insights-page">

      {/* =========================================
          HERO
      ========================================= */}

      <section className="insights-hero">

        <div className="insights-hero-content">

          <div className="insights-eyebrow">
            <span className="eyebrow-dot" />
            MODEL INTELLIGENCE
          </div>

          <h1>
            Understand the
            <br />
            <span>intelligence</span>
            behind your salary.
          </h1>

          <p>
            Explore how SalaryAI transforms structured employment
            information into machine-learning powered salary estimates.
          </p>

          <div className="hero-status">

            <div className="status-dot" />

            <span>Model ready</span>

            <span className="status-divider" />

            <span>Regression model</span>

          </div>

        </div>


        {/* MODEL VISUAL */}

        <div className="model-visual">

          <div className="visual-grid" />

          <div className="model-orbit orbit-one" />
          <div className="model-orbit orbit-two" />

          <div className="model-core">

            <div className="core-icon">
              <BrainCircuit size={34} />
            </div>

            <strong>ML MODEL</strong>

            <span>Salary Regression</span>

            <div className="core-status">
              <span />
              Processing ready
            </div>

          </div>

          <div className="floating-card card-top">

            <Database size={17} />

            <div>
              <strong>15,000+</strong>
              <span>Training records</span>
            </div>

          </div>

          <div className="floating-card card-bottom">

            <Activity size={17} />

            <div>
              <strong>19</strong>
              <span>Dataset features</span>
            </div>

          </div>

        </div>

      </section>


      {/* =========================================
          MODEL OVERVIEW
      ========================================= */}

      <section className="model-overview">

        <div className="section-heading">

          <div>
            <span className="section-kicker">
              01 / MODEL OVERVIEW
            </span>

            <h2>
              The engine behind
              <span> SalaryAI.</span>
            </h2>
          </div>

          <p>
            A regression-based machine learning system designed
            to identify relationships between employment characteristics
            and annual compensation.
          </p>

        </div>


        <div className="metric-grid">

          <div className="metric-card featured">

            <div className="metric-icon">
              <BrainCircuit size={21} />
            </div>

            <span>MODEL TYPE</span>

            <strong>Regression</strong>

            <p>
              Predicts continuous annual salary values.
            </p>

          </div>


          <div className="metric-card">

            <div className="metric-icon">
              <Database size={21} />
            </div>

            <span>DATASET</span>

            <strong>15,000+</strong>

            <p>
              Structured employment records.
            </p>

          </div>


          <div className="metric-card">

            <div className="metric-icon">
              <Layers3 size={21} />
            </div>

            <span>FEATURES</span>

            <strong>19</strong>

            <p>
              Job, experience and employment attributes.
            </p>

          </div>


          <div className="metric-card">

            <div className="metric-icon">
              <Target size={21} />
            </div>

            <span>TARGET</span>

            <strong>Salary</strong>

            <p>
              Estimated annual compensation.
            </p>

          </div>

        </div>

      </section>


      {/* =========================================
          HOW IT WORKS
      ========================================= */}

      <section className="pipeline-section">

        <div className="section-heading centered">

          <span className="section-kicker">
            02 / HOW IT WORKS
          </span>

          <h2>
            From information
            <span> to prediction.</span>
          </h2>

          <p>
            SalaryAI follows a structured pipeline to transform
            employment information into a salary estimate.
          </p>

        </div>


        <div className="pipeline">

          {pipeline.map((item, index) => {

            const Icon = item.icon;

            return (
              <React.Fragment key={item.number}>

                <div className="pipeline-card">

                  <div className="pipeline-top">

                    <span>{item.number}</span>

                    <div className="pipeline-icon">
                      <Icon size={21} />
                    </div>

                  </div>

                  <h3>{item.title}</h3>

                  <p>{item.text}</p>

                </div>

                {index < pipeline.length - 1 && (
                  <ArrowRight className="pipeline-arrow" size={20} />
                )}

              </React.Fragment>
            );

          })}

        </div>

      </section>


      {/* =========================================
          FEATURE IMPORTANCE
      ========================================= */}

      <section className="feature-section">

        <div className="feature-copy">

          <span className="section-kicker">
            03 / FEATURE IMPORTANCE
          </span>

          <h2>
            What influences
            <span> salary predictions?</span>
          </h2>

          <p>
            Different employment characteristics contribute differently
            to the model's salary estimation process.
          </p>


          <div className="feature-note">

            <Sparkles size={19} />

            <div>
              <strong>Model interpretability</strong>

              <p>
                Feature importance helps explain which inputs
                have the strongest relationship with predicted salary.
              </p>
            </div>

          </div>

        </div>


        <div className="feature-chart">

          <div className="chart-header">

            <div>
              <strong>Relative importance</strong>
              <span>Model feature contribution</span>
            </div>

            <BarChart3 size={21} />

          </div>


          <div className="feature-list">

            {features.map((feature, index) => (

              <div className="feature-row" key={feature.name}>

                <div className="feature-label">

                  <span className="feature-rank">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <strong>{feature.name}</strong>

                  <span>{feature.value}%</span>

                </div>

                <div className="feature-bar">

                  <div
                    className="feature-progress"
                    style={{
                      width: `${feature.value}%`,
                    }}
                  />

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* =========================================
          MODEL QUALITY
      ========================================= */}

      <section className="quality-section">

        <div className="quality-header">

          <span className="section-kicker">
            04 / MODEL QUALITY
          </span>

          <h2>
            Built for
            <span> meaningful estimates.</span>
          </h2>

          <p>
            The prediction system is designed to provide useful
            estimates based on patterns learned from the dataset.
          </p>

        </div>


        <div className="quality-grid">

          <div className="quality-card">

            <div className="quality-icon">
              <Target size={21} />
            </div>

            <div>
              <strong>Continuous prediction</strong>

              <p>
                Salary is treated as a numerical target,
                allowing the model to estimate a specific
                annual compensation value.
              </p>
            </div>

          </div>


          <div className="quality-card">

            <div className="quality-icon">
              <GitBranch size={21} />
            </div>

            <div>
              <strong>Structured inputs</strong>

              <p>
                Multiple job and employee attributes are
                considered together rather than relying on
                a single characteristic.
              </p>
            </div>

          </div>


          <div className="quality-card">

            <div className="quality-icon">
              <ShieldCheck size={21} />
            </div>

            <div>
              <strong>Data-driven estimates</strong>

              <p>
                Predictions are generated from patterns learned
                from structured employment and salary information.
              </p>
            </div>

          </div>

        </div>

      </section>


      {/* =========================================
          CTA
      ========================================= */}

      <section className="insights-cta">

        <div>

          <span className="section-kicker">
            READY TO TEST THE MODEL?
          </span>

          <h2>
            See what your
            <span> market value looks like.</span>
          </h2>

          <p>
            Enter your employment information and generate
            a personalized salary estimate.
          </p>

        </div>

        <a
          href="/prediction"
          className="insights-cta-button"
        >
          Make a prediction
          <ArrowRight size={18} />
        </a>

      </section>

    </main>
  );
}