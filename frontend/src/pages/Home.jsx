import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BrainCircuit,
  BarChart3,
  Calculator,
  Database,
  Sparkles,
  TrendingUp,
  BriefcaseBusiness,
  GraduationCap,
  Globe2,
  Building2,
  Cpu,
  CircleDollarSign,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";
import "../styles/home.css";

const Home = () => {
  return (
    <main className="salary-home">

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="home-hero">
        <div className="home-container hero-grid">

          {/* LEFT */}
          <div className="hero-content">

            <div className="hero-badge">
              <span className="hero-badge-dot" />
              AI-POWERED SALARY INTELLIGENCE
            </div>

            <h1>
              Predict salary.
              <br />
              <span>Understand the market.</span>
            </h1>

            <p className="hero-description">
              SalaryAI transforms job-market information into intelligent
              salary estimates and meaningful compensation insights using
              machine learning.
            </p>

            <div className="hero-actions">

              <Link to="/prediction" className="home-primary-btn">
                Make a Prediction
                <ArrowRight size={18} />
              </Link>

              <Link to="/analytics" className="home-secondary-btn">
                Explore Analytics
                <BarChart3 size={17} />
              </Link>

            </div>

            <div className="hero-trust">

              <div className="trust-item">
                <CheckCircle2 size={15} />
                <span>Data-driven predictions</span>
              </div>

              <div className="trust-item">
                <CheckCircle2 size={15} />
                <span>Machine learning powered</span>
              </div>

            </div>

          </div>


          {/* RIGHT — AI VISUAL */}
          <div className="hero-visual-wrapper">

            <div className="hero-visual-glow" />

            <div className="hero-visual">

              <div className="visual-header">

                <div className="visual-title">
                  <div className="visual-logo">
                    <BrainCircuit size={21} />
                  </div>

                  <div>
                    <span>SalaryAI ENGINE</span>
                    <strong>Salary Intelligence</strong>
                  </div>
                </div>

                <div className="engine-status">
                  <span />
                  Ready
                </div>

              </div>


              <div className="visual-line" />


              <div className="prediction-flow">

                {/* INPUT */}
                <div className="flow-column">

                  <span className="flow-label">
                    JOB INFORMATION
                  </span>

                  <div className="flow-card">
                    <BriefcaseBusiness size={17} />
                    <div>
                      <strong>Job Role</strong>
                      <span>AI Engineer</span>
                    </div>
                  </div>

                  <div className="flow-card">
                    <TrendingUp size={17} />
                    <div>
                      <strong>Experience</strong>
                      <span>Senior · 8 yrs</span>
                    </div>
                  </div>

                  <div className="flow-card">
                    <Building2 size={17} />
                    <div>
                      <strong>Industry</strong>
                      <span>Technology</span>
                    </div>
                  </div>

                </div>


                {/* PROCESS */}
                <div className="flow-connector">

                  <span />
                  <span />
                  <span />

                </div>


                {/* MODEL */}
                <div className="model-card">

                  <div className="model-icon">
                    <BrainCircuit size={29} />
                  </div>

                  <strong>ML MODEL</strong>

                  <span>Regression</span>

                  <div className="model-pulse">
                    Processing
                  </div>

                </div>


                {/* PROCESS */}
                <div className="flow-connector">

                  <span />
                  <span />
                  <span />

                </div>


                {/* RESULT */}
                <div className="salary-result">

                  <div className="result-icon">
                    <CircleDollarSign size={24} />
                  </div>

                  <span>ESTIMATED SALARY</span>

                  <strong>$124,850</strong>

                  <small>USD / year</small>

                  <div className="result-confidence">
                    <span />
                    Model estimate
                  </div>

                </div>

              </div>

            </div>
          </div>

        </div>
      </section>


      {/* =====================================================
          DATASET PROOF
      ===================================================== */}

      <section className="dataset-proof">

        <div className="home-container">

          <div className="proof-header">
            <span>BUILT ON REAL DATA</span>
            <p>
              SalaryAI is powered by a structured dataset containing
              job, company, employee and compensation information.
            </p>
          </div>


          <div className="proof-grid">

            <div className="proof-card">
              <div className="proof-icon">
                <Database size={21} />
              </div>

              <div>
                <strong>15,000+</strong>
                <span>Job Records</span>
              </div>
            </div>


            <div className="proof-card">
              <div className="proof-icon">
                <Cpu size={21} />
              </div>

              <div>
                <strong>19</strong>
                <span>Dataset Features</span>
              </div>
            </div>


            <div className="proof-card">
              <div className="proof-icon">
                <Globe2 size={21} />
              </div>

              <div>
                <strong>15</strong>
                <span>Industries</span>
              </div>
            </div>


            <div className="proof-card">
              <div className="proof-icon">
                <TrendingUp size={21} />
              </div>

              <div>
                <strong>4</strong>
                <span>Experience Levels</span>
              </div>
            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          WHAT SALARYAI DOES
      ===================================================== */}

      <section className="capabilities-section">

        <div className="home-container">

          <div className="section-heading home-heading-center">

            <span className="section-eyebrow">
              THE SALARYAI PLATFORM
            </span>

            <h2>
              From job information to
              <span> salary intelligence.</span>
            </h2>

            <p>
              Three connected capabilities turn structured employment
              data into useful decisions.
            </p>

          </div>


          <div className="capability-grid">

            {/* CARD 1 */}
            <article className="capability-card">

              <div className="capability-number">
                01
              </div>

              <div className="capability-icon">
                <Calculator size={24} />
              </div>

              <h3>Salary Prediction</h3>

              <p>
                Enter job and employee characteristics to receive
                a machine-learning based annual salary estimate.
              </p>

              <Link to="/prediction" className="capability-link">
                Try prediction
                <ArrowRight size={16} />
              </Link>

            </article>


            {/* CARD 2 */}
            <article className="capability-card featured">

              <div className="capability-number">
                02
              </div>

              <div className="capability-icon">
                <BarChart3 size={24} />
              </div>

              <h3>Market Analytics</h3>

              <p>
                Explore salary patterns across experience, industries,
                education, work arrangements and other job factors.
              </p>

              <Link to="/analytics" className="capability-link">
                Explore analytics
                <ArrowRight size={16} />
              </Link>

            </article>


            {/* CARD 3 */}
            <article className="capability-card">

              <div className="capability-number">
                03
              </div>

              <div className="capability-icon">
                <BrainCircuit size={24} />
              </div>

              <h3>Model Intelligence</h3>

              <p>
                Understand how SalaryAI processes features and turns
                structured job information into predictions.
              </p>

              <Link to="/model-insights" className="capability-link">
                Understand the model
                <ArrowRight size={16} />
              </Link>

            </article>

          </div>

        </div>

      </section>


      {/* =====================================================
          DATASET COVERAGE
      ===================================================== */}

      <section className="coverage-section">

        <div className="home-container coverage-layout">

          {/* LEFT */}
          <div className="coverage-intro">

            <span className="section-eyebrow">
              WHAT THE DATA KNOWS
            </span>

            <h2>
              A broader view of
              <span> the job market.</span>
            </h2>

            <p>
              The dataset combines multiple dimensions of employment
              information, allowing SalaryAI to understand more than
              salary alone.
            </p>

            <Link to="/about" className="text-link">
              Explore the dataset
              <ChevronRight size={17} />
            </Link>

          </div>


          {/* RIGHT */}
          <div className="coverage-grid">

            <div className="coverage-card">

              <div className="coverage-icon">
                <BriefcaseBusiness size={21} />
              </div>

              <h3>Job Information</h3>

              <p>
                Job title, experience level, employment type
                and years of experience.
              </p>

            </div>


            <div className="coverage-card">

              <div className="coverage-icon">
                <CircleDollarSign size={21} />
              </div>

              <h3>Compensation</h3>

              <p>
                Annual salary and salary currency provide
                the core prediction target.
              </p>

            </div>


            <div className="coverage-card">

              <div className="coverage-icon">
                <Building2 size={21} />
              </div>

              <h3>Company & Location</h3>

              <p>
                Company size, company location and employee
                residence add market context.
              </p>

            </div>


            <div className="coverage-card">

              <div className="coverage-icon">
                <GraduationCap size={21} />
              </div>

              <h3>Skills & Education</h3>

              <p>
                Required skills and education requirements
                describe the qualifications behind each role.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          HOW IT WORKS
      ===================================================== */}

      <section className="process-section">

        <div className="home-container">

          <div className="section-heading home-heading-center">

            <span className="section-eyebrow">
              HOW IT WORKS
            </span>

            <h2>
              Turning structured data into
              <span> a salary estimate.</span>
            </h2>

          </div>


          <div className="process-flow">

            <div className="process-step">

              <div className="process-step-number">
                01
              </div>

              <div className="process-step-icon">
                <Database size={23} />
              </div>

              <h3>Job Data</h3>

              <p>
                Job and employee characteristics enter the
                SalaryAI workflow.
              </p>

            </div>


            <div className="process-arrow">
              <ArrowRight size={20} />
            </div>


            <div className="process-step">

              <div className="process-step-number">
                02
              </div>

              <div className="process-step-icon">
                <Sparkles size={23} />
              </div>

              <h3>Feature Processing</h3>

              <p>
                Relevant information is transformed into
                model-ready features.
              </p>

            </div>


            <div className="process-arrow">
              <ArrowRight size={20} />
            </div>


            <div className="process-step">

              <div className="process-step-number">
                03
              </div>

              <div className="process-step-icon">
                <BrainCircuit size={23} />
              </div>

              <h3>ML Model</h3>

              <p>
                The trained regression model evaluates the
                processed information.
              </p>

            </div>


            <div className="process-arrow">
              <ArrowRight size={20} />
            </div>


            <div className="process-step">

              <div className="process-step-number">
                04
              </div>

              <div className="process-step-icon">
                <CircleDollarSign size={23} />
              </div>

              <h3>Salary Estimate</h3>

              <p>
                SalaryAI produces an estimated annual salary
                based on the supplied inputs.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          FINAL CTA
      ===================================================== */}

      <section className="home-cta-section">

        <div className="home-container">

          <div className="home-cta">

            <div>

              <span className="section-eyebrow">
                START EXPLORING
              </span>

              <h2>
                See what your job profile
                <span> is worth.</span>
              </h2>

              <p>
                Make a prediction or explore the salary market
                through SalaryAI.
              </p>

            </div>


            <div className="cta-actions">

              <Link to="/prediction" className="home-primary-btn">
                Predict My Salary
                <ArrowRight size={18} />
              </Link>

              <Link to="/dashboard" className="home-cta-link">
                View Dashboard
                <ChevronRight size={17} />
              </Link>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
};

export default Home;