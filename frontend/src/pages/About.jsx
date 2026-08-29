import React from "react";
import {
  ArrowRight,
  BarChart3,
  BrainCircuit,
  CheckCircle2,
  Database,
  Gauge,
  Lightbulb,
  LineChart,
  MousePointerClick,
  ShieldCheck,
  Sparkles,
  Target,
} from "lucide-react";

import "../styles/about.css";

const problemCards = [
  {
    icon: Target,
    number: "01",
    title: "Salary Estimation",
    text: "Estimate potential annual compensation from the characteristics of a job profile instead of relying only on broad salary averages.",
  },
  {
    icon: LineChart,
    number: "02",
    title: "Data Understanding",
    text: "Explore how different employment characteristics are associated with compensation across the available job-market data.",
  },
  {
    icon: BrainCircuit,
    number: "03",
    title: "Machine Learning",
    text: "Apply a regression-based machine-learning approach to learn salary patterns from historical examples.",
  },
];

const workflow = [
  {
    number: "01",
    icon: Database,
    title: "Understand the Data",
    text: "Relevant job, employment and compensation information is examined to identify useful patterns and relationships.",
  },
  {
    number: "02",
    icon: Sparkles,
    title: "Prepare the Features",
    text: "Raw information is processed and transformed into a format that can be effectively used by the machine-learning model.",
  },
  {
    number: "03",
    icon: BrainCircuit,
    title: "Learn Salary Patterns",
    text: "A regression model learns relationships between job characteristics and known salary values during training.",
  },
  {
    number: "04",
    icon: MousePointerClick,
    title: "Deliver the Result",
    text: "The trained model is connected to the SalaryAI interface, allowing users to interact with the prediction system.",
  },
];

const platformFeatures = [
  {
    icon: Gauge,
    title: "Prediction",
    text: "Generate a data-driven salary estimate from a selected job profile.",
  },
  {
    icon: BarChart3,
    title: "Analytics",
    text: "Explore broader compensation patterns instead of viewing an individual prediction in isolation.",
  },
  {
    icon: BrainCircuit,
    title: "Model Insights",
    text: "Understand the role and performance of the machine-learning component behind the application.",
  },
  {
    icon: MousePointerClick,
    title: "Interactive Experience",
    text: "Interact with the complete project through a dedicated web interface rather than a standalone notebook.",
  },
];

const scopeItems = [
  "Exploring salary prediction with machine learning",
  "Understanding compensation patterns",
  "Demonstrating an end-to-end ML application",
  "Connecting a trained model with a web interface",
];

export default function About() {
  return (
    <main className="about-page">

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="about-hero">

        <div className="about-hero-content">

          <div className="about-eyebrow">
            <span className="about-eyebrow-dot" />
            ABOUT SALARYAI
          </div>

          <h1>
            Making salary data
            <span> easier to understand.</span>
          </h1>

          <p className="about-hero-description">
            SalaryAI is an intelligent salary prediction platform
            built to explore how job characteristics and employment
            factors relate to compensation.
          </p>

          <p className="about-hero-subtext">
            The project combines machine learning, structured job
            data and an interactive web interface to turn complex
            salary information into understandable insights.
          </p>

          <div className="about-hero-actions">
            <div className="about-status">
              <CheckCircle2 size={17} />
              <span>Machine-learning powered</span>
            </div>

            <div className="about-status">
              <CheckCircle2 size={17} />
              <span>Interactive platform</span>
            </div>
          </div>

        </div>


        {/* HERO VISUAL */}

        <div className="about-hero-visual">

          <div className="about-visual-grid" />

          <div className="about-visual-orbit about-orbit-one" />
          <div className="about-visual-orbit about-orbit-two" />

          <div className="about-engine-card">

            <div className="about-engine-top">
              <span>SALARYAI</span>

              <div className="about-engine-live">
                <span />
                MODEL ACTIVE
              </div>
            </div>

            <div className="about-engine-icon">
              <BrainCircuit size={38} />
            </div>

            <span className="about-engine-label">
              INTELLIGENT PREDICTION
            </span>

            <h3>
              From job
              <br />
              <span>characteristics</span>
              <br />
              to salary insight.
            </h3>

            <div className="about-engine-line">
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>

          </div>

          <div className="about-floating about-floating-one">
            <Database size={18} />
            <div>
              <strong>Structured Data</strong>
              <span>Input foundation</span>
            </div>
          </div>

          <div className="about-floating about-floating-two">
            <LineChart size={18} />
            <div>
              <strong>Learned Patterns</strong>
              <span>Model output</span>
            </div>
          </div>

        </div>

      </section>


      {/* =====================================================
          PROJECT IDEA
      ===================================================== */}

      <section className="about-section about-idea-section">

        <div className="about-section-label">
          <span>01</span>
          THE IDEA
        </div>

        <div className="about-idea-grid">

          <div className="about-section-title">

            <span className="section-kicker">
              WHY SALARYAI?
            </span>

            <h2>
              Understanding salary
              <span> shouldn't require guessing.</span>
            </h2>

          </div>

          <div className="about-idea-content">

            <p className="about-large-text">
              SalaryAI was developed to demonstrate how machine
              learning can be applied to a real-world compensation
              problem.
            </p>

            <p>
              Instead of depending only on simple salary averages,
              the platform considers multiple characteristics of a
              job and uses patterns learned from historical data to
              produce a salary estimate.
            </p>

            <p>
              The project brings the complete journey together —
              from preparing the data and training a model to making
              that model accessible through an interactive web
              application.
            </p>

          </div>

        </div>

      </section>


      {/* =====================================================
          PROBLEM
      ===================================================== */}

      <section className="about-section about-problem-section">

        <div className="about-section-heading">

          <div>
            <span className="section-kicker">
              02 / THE PROBLEM
            </span>

            <h2>
              What is SalaryAI
              <span> trying to solve?</span>
            </h2>
          </div>

          <p>
            The platform focuses on making salary estimation and
            compensation analysis more accessible through data and
            machine learning.
          </p>

        </div>


        <div className="about-problem-grid">

          {problemCards.map((item) => {

            const Icon = item.icon;

            return (
              <article
                className="about-problem-card"
                key={item.number}
              >

                <div className="about-card-number">
                  {item.number}
                </div>

                <div className="about-problem-icon">
                  <Icon size={23} />
                </div>

                <h3>{item.title}</h3>

                <p>{item.text}</p>

                <div className="about-card-arrow">
                  <ArrowRight size={17} />
                </div>

              </article>
            );
          })}

        </div>

      </section>


      {/* =====================================================
          HOW IT WORKS
      ===================================================== */}

      <section className="about-section about-workflow-section">

        <div className="about-workflow-heading">

          <div>
            <span className="section-kicker">
              03 / HOW IT WORKS
            </span>

            <h2>
              From data
              <span> to intelligence.</span>
            </h2>
          </div>

          <p>
            SalaryAI follows an end-to-end machine-learning workflow
            that transforms structured employment information into a
            usable prediction.
          </p>

        </div>


        <div className="about-workflow">

          {workflow.map((step, index) => {

            const Icon = step.icon;

            return (
              <div
                className="about-workflow-row"
                key={step.number}
              >

                <div className="about-workflow-number">
                  {step.number}
                </div>

                <div className="about-workflow-icon">
                  <Icon size={23} />
                </div>

                <div className="about-workflow-content">

                  <h3>{step.title}</h3>

                  <p>{step.text}</p>

                </div>

                <div className="about-workflow-marker">
                  {index < workflow.length - 1 ? (
                    <span />
                  ) : (
                    <CheckCircle2 size={19} />
                  )}
                </div>

              </div>
            );
          })}

        </div>

      </section>


      {/* =====================================================
          PLATFORM
      ===================================================== */}

      <section className="about-section about-platform-section">

        <div className="about-section-heading centered">

          <span className="section-kicker">
            04 / THE PLATFORM
          </span>

          <h2>
            More than a prediction
            <span> interface.</span>
          </h2>

          <p>
            SalaryAI brings different parts of the machine-learning
            project together so the user can explore the system from
            multiple perspectives.
          </p>

        </div>


        <div className="about-platform-grid">

          {platformFeatures.map((feature, index) => {

            const Icon = feature.icon;

            return (
              <article
                className="about-platform-card"
                key={feature.title}
              >

                <div className="about-platform-top">

                  <span>
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="about-platform-icon">
                    <Icon size={21} />
                  </div>

                </div>

                <h3>{feature.title}</h3>

                <p>{feature.text}</p>

              </article>
            );
          })}

        </div>

      </section>


      {/* =====================================================
          MACHINE LEARNING
      ===================================================== */}

      <section className="about-section about-ml-section">

        <div className="about-ml-visual">

          <div className="ml-grid" />

          <div className="ml-node ml-node-one">
            <Database size={17} />
          </div>

          <div className="ml-node ml-node-two">
            <Sparkles size={17} />
          </div>

          <div className="ml-node ml-node-three">
            <BrainCircuit size={19} />
          </div>

          <div className="ml-node ml-node-four">
            <BarChart3 size={17} />
          </div>

          <div className="ml-center">
            <BrainCircuit size={35} />
            <span>MODEL</span>
          </div>

          <div className="ml-connection connection-one" />
          <div className="ml-connection connection-two" />
          <div className="ml-connection connection-three" />
          <div className="ml-connection connection-four" />

        </div>


        <div className="about-ml-content">

          <span className="section-kicker">
            05 / MACHINE LEARNING
          </span>

          <h2>
            From data patterns
            <span> to salary estimates.</span>
          </h2>

          <p className="about-ml-lead">
            SalaryAI treats salary prediction as a regression
            problem.
          </p>

          <p>
            The model learns from historical examples where job
            characteristics are associated with known salaries.
            During training, it identifies relationships within
            those examples that can later be used for a new job
            profile.
          </p>

          <p>
            The resulting prediction is a <strong>data-driven
            estimate</strong>, not a guaranteed future salary.
            Its usefulness depends on the patterns and information
            available in the underlying data.
          </p>

        </div>

      </section>


      {/* =====================================================
          PROJECT SCOPE
      ===================================================== */}

      <section className="about-section about-scope-section">

        <div className="about-scope-header">

          <span className="section-kicker">
            06 / PROJECT SCOPE
          </span>

          <h2>
            Designed for
            <span> exploration.</span>
          </h2>

          <p>
            SalaryAI is a project for applying and demonstrating
            machine-learning concepts in an interactive application.
          </p>

        </div>


        <div className="about-scope-grid">

          <div className="about-scope-card">

            <div className="about-scope-card-header">
              <div className="about-scope-icon">
                <CheckCircle2 size={21} />
              </div>

              <h3>What SalaryAI is designed for</h3>
            </div>

            <div className="scope-list">

              {scopeItems.map((item) => (
                <div
                  className="scope-list-item"
                  key={item}
                >
                  <CheckCircle2 size={16} />
                  <span>{item}</span>
                </div>
              ))}

            </div>

          </div>


          <div className="about-scope-card limitation-card">

            <div className="about-scope-card-header">

              <div className="about-scope-icon muted">
                <ShieldCheck size={21} />
              </div>

              <h3>What the prediction means</h3>

            </div>

            <p>
              SalaryAI should not be treated as a guaranteed salary
              calculator. Actual compensation can vary because of
              factors that may not be represented in the available
              data.
            </p>

            <div className="limitation-note">
              <Lightbulb size={17} />

              <span>
                Use the prediction as a data-driven reference,
                not as a fixed market value.
              </span>
            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          FINAL STATEMENT
      ===================================================== */}

      <section className="about-final">

        <div className="about-final-content">

          <span className="section-kicker">
            THE PROJECT IN ONE LINE
          </span>

          <h2>
            Data in.
            <br />
            <span>Intelligence out.</span>
          </h2>

          <p>
            SalaryAI connects data preparation, machine learning
            and frontend development into one practical project —
            showing how a predictive model can move from a dataset
            into an interactive application.
          </p>

        </div>

        <div className="about-final-badge">

          <BrainCircuit size={27} />

          <div>
            <span>BUILT WITH</span>
            <strong>Machine Learning</strong>
          </div>

        </div>

      </section>

    </main>
  );
}