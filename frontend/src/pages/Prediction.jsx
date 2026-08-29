import React, { useMemo, useState } from "react";
import {
  BriefcaseBusiness,
  Building2,
  MapPin,
  Home,
  TrendingUp,
  Clock3,
  GraduationCap,
  Users,
  Monitor,
  Sparkles,
  BrainCircuit,
  RotateCcw,
  ArrowRight,
  ChevronDown,
  Search,
  X,
  AlertCircle,
  CheckCircle2,
  IndianRupee,
  DollarSign,
} from "lucide-react";

import "../styles/prediction.css";

/* =========================================================
   CONFIGURATION
========================================================= */

// Change this rate whenever required.
// Example: 1 USD = 88 INR
const USD_TO_INR = 95;

/* =========================================================
   DATA OPTIONS
========================================================= */

const industries = [
  "Technology",
  "Finance",
  "Healthcare",
  "Education",
  "Retail",
  "Manufacturing",
  "Consulting",
  "Media",
  "Telecommunications",
  "Transportation",
  "Energy",
  "Government",
  "Real Estate",
  "Hospitality",
  "Other",
];

const experienceLevels = [
  "Entry-level",
  "Mid-level",
  "Senior",
  "Executive",
];

const educationLevels = [
  "High School",
  "Bachelor's",
  "Master's",
  "PhD",
];

const employmentTypes = [
  "Full-time",
  "Part-time",
  "Contract",
  "Freelance",
];

const workTypes = [
  "On-site",
  "Hybrid",
  "Remote",
];

const jobTitles = [
  "AI Research Scientist",
  "AI Engineer",
  "Machine Learning Engineer",
  "Machine Learning Scientist",
  "Data Scientist",
  "Data Analyst",
  "Data Engineer",
  "Software Engineer",
  "Software Developer",
  "Full Stack Developer",
  "Frontend Developer",
  "Backend Developer",
  "DevOps Engineer",
  "Cloud Engineer",
  "Cloud Architect",
  "Solutions Architect",
  "Data Architect",
  "Database Administrator",
  "Business Analyst",
  "Business Intelligence Analyst",
  "Product Manager",
  "Project Manager",
  "Product Designer",
  "UX Designer",
  "UI Designer",
  "Cybersecurity Analyst",
  "Cybersecurity Engineer",
  "Security Engineer",
  "Network Engineer",
  "Systems Engineer",
  "Systems Administrator",
  "QA Engineer",
  "Automation Engineer",
  "Research Scientist",
  "Research Engineer",
  "Statistician",
  "Financial Analyst",
  "Financial Manager",
  "Marketing Analyst",
  "Marketing Manager",
  "HR Analyst",
  "HR Manager",
  "Operations Manager",
  "Sales Manager",
];

const locations = [
  "United States",
  "India",
  "United Kingdom",
  "Canada",
  "Germany",
  "France",
  "Australia",
  "Singapore",
  "Netherlands",
  "Switzerland",
  "Ireland",
  "Spain",
  "Italy",
  "Sweden",
  "Denmark",
  "Norway",
  "Finland",
  "Belgium",
  "Austria",
  "New Zealand",
  "Japan",
  "South Korea",
  "United Arab Emirates",
  "Saudi Arabia",
  "Israel",
  "Brazil",
  "Mexico",
  "South Africa",
  "Poland",
  "Portugal",
];

/* =========================================================
   INITIAL FORM
========================================================= */

const initialForm = {
  jobTitle: "",
  industry: "",
  location: "",
  employeeResidence: "",
  experienceLevel: "",
  yearsExperience: "",
  educationLevel: "",
  employmentType: "",
  workType: "",
};

/* =========================================================
   SEARCHABLE SELECT
========================================================= */

function SearchableSelect({
  value,
  options,
  placeholder,
  icon: Icon,
  onChange,
  name,
  required = false,
}) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const filteredOptions = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) {
      return options;
    }

    return options.filter((option) =>
      option.toLowerCase().includes(query)
    );
  }, [options, search]);

  const handleSelect = (option) => {
    onChange({
      target: {
        name,
        value: option,
      },
    });

    setSearch("");
    setOpen(false);
  };

  const handleClear = (event) => {
    event.stopPropagation();

    onChange({
      target: {
        name,
        value: "",
      },
    });
  };

  return (
    <div
      className={`search-select ${
        open ? "search-select-open" : ""
      }`}
    >
      <button
        type="button"
        className="search-select-trigger"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <Icon size={17} />

        <span
          className={
            value
              ? "search-select-value"
              : "search-select-placeholder"
          }
        >
          {value || placeholder}
        </span>

        {value ? (
          <X
            size={15}
            className="search-select-clear"
            onClick={handleClear}
          />
        ) : (
          <ChevronDown
            size={17}
            className={`search-select-chevron ${
              open ? "rotate" : ""
            }`}
          />
        )}
      </button>

      {open && (
        <div className="search-select-menu">
          <div className="search-select-search">
            <Search size={15} />

            <input
              autoFocus
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={`Search ${placeholder.toLowerCase()}...`}
              onClick={(e) => e.stopPropagation()}
            />
          </div>

          <div
            className="search-select-options"
            role="listbox"
          >
            {filteredOptions.length > 0 ? (
              filteredOptions.map((option) => (
                <button
                  type="button"
                  key={option}
                  className={`search-select-option ${
                    value === option ? "selected" : ""
                  }`}
                  onClick={() => handleSelect(option)}
                >
                  <span>{option}</span>

                  {value === option && (
                    <CheckCircle2 size={15} />
                  )}
                </button>
              ))
            ) : (
              <div className="search-select-empty">
                No matching options found.
              </div>
            )}
          </div>

          <div className="search-select-footer">
            {filteredOptions.length}{" "}
            {filteredOptions.length === 1
              ? "option"
              : "options"}
          </div>
        </div>
      )}

      {required && (
        <input
          tabIndex={-1}
          className="hidden-required-input"
          value={value}
          onChange={() => {}}
          required
          aria-hidden="true"
        />
      )}
    </div>
  );
}

/* =========================================================
   CURRENCY FORMATTERS
========================================================= */

const formatUSD = (value) => {
  return Number(value).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
};

const formatINR = (value) => {
  return Number(value).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
};

/* =========================================================
   PREDICTION PAGE
========================================================= */

export default function Prediction() {
  const [form, setForm] = useState(initialForm);

  const [prediction, setPrediction] = useState(null);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  /* =======================================================
     HANDLE INPUT CHANGE
  ======================================================= */

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (error) {
      setError("");
    }
  };

  /* =======================================================
     RESET FORM
  ======================================================= */

  const handleReset = () => {
    setForm(initialForm);
    setPrediction(null);
    setError("");
  };

  /* =======================================================
     VALIDATE FORM
  ======================================================= */

  const validateForm = () => {
    if (!form.jobTitle.trim()) {
      return "Please select a job title.";
    }

    if (!form.industry) {
      return "Please select an industry.";
    }

    if (!form.location) {
      return "Please select the company location.";
    }

    if (!form.employeeResidence) {
      return "Please select the employee residence.";
    }

    if (!form.experienceLevel) {
      return "Please select the experience level.";
    }

    if (
      form.yearsExperience === "" ||
      Number(form.yearsExperience) < 0
    ) {
      return "Please enter valid years of experience.";
    }

    if (!form.educationLevel) {
      return "Please select the education level.";
    }

    if (!form.employmentType) {
      return "Please select the employment type.";
    }

    if (!form.workType) {
      return "Please select the work type.";
    }

    return "";
  };

  /* =======================================================
     BUILD BACKEND PAYLOAD
  ======================================================= */

  const buildPredictionPayload = () => {
    let remoteRatio = 0;

    if (form.workType === "Remote") {
      remoteRatio = 100;
    } else if (form.workType === "Hybrid") {
      remoteRatio = 50;
    } else {
      remoteRatio = 0;
    }

    return {
      experience_level: form.experienceLevel,

      employment_type: form.employmentType,

      company_location: form.location,

      company_size: "Medium",

      employee_residence: form.employeeResidence,

      remote_ratio: remoteRatio,

      education_required: form.educationLevel,

      years_experience: Number(form.yearsExperience),

      industry: form.industry,

      job_description_length: 500,

      benefits_score: 0.5,
    };
  };

  /* =======================================================
     PREDICT SALARY
  ======================================================= */

  const handlePredict = async (e) => {
    e.preventDefault();

    const validationError = validateForm();

    if (validationError) {
      setError(validationError);
      return;
    }

    setError("");
    setPrediction(null);
    setLoading(true);

    try {
      const payload = buildPredictionPayload();

      console.log("========================================");
      console.log("Sending prediction payload:", payload);
      console.log("========================================");

      /* =====================================================
         CALL FASTAPI
      ===================================================== */

      const response = await fetch(
        "http://127.0.0.1:8000/api/predict",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },

          body: JSON.stringify(payload),
        }
      );

      /* =====================================================
         READ RESPONSE
      ===================================================== */

      const data = await response.json();

      console.log("Prediction API response:", data);

      /* =====================================================
         API ERROR
      ===================================================== */

      if (!response.ok) {
        let message = "Prediction failed.";

        if (typeof data.detail === "string") {
          message = data.detail;
        } else if (Array.isArray(data.detail)) {
          message = data.detail
            .map((item) => item.msg)
            .join(", ");
        }

        throw new Error(message);
      }

      /* =====================================================
         VALIDATE RESPONSE
      ===================================================== */

      if (
        !data ||
        data.prediction === undefined ||
        data.prediction === null
      ) {
        throw new Error(
          "Invalid prediction response received from backend."
        );
      }

      /* =====================================================
         USD SALARY
      ===================================================== */

      const salaryUSD = Number(data.prediction);

      if (!Number.isFinite(salaryUSD)) {
        throw new Error(
          "Backend returned an invalid salary value."
        );
      }

      /* =====================================================
         INR SALARY

         If backend later returns salary_inr,
         use that value.

         Otherwise calculate using USD_TO_INR.
      ===================================================== */

      const salaryINR =
        data.salary_inr !== undefined &&
        data.salary_inr !== null
          ? Number(data.salary_inr)
          : salaryUSD * USD_TO_INR;

      /* =====================================================
         STORE RESULT
      ===================================================== */

      setPrediction({
        salaryUSD,
        salaryINR,
        currency: data.currency || "USD",
        exchangeRate: USD_TO_INR,
      });

      console.log("Salary USD:", salaryUSD);
      console.log("Salary INR:", salaryINR);

    } catch (err) {
      console.error("Prediction error:", err);

      setPrediction(null);

      setError(
        err.message ||
          "Unable to generate the prediction. Please check that the backend service is running."
      );
    } finally {
      setLoading(false);
    }
  };

  /* =========================================================
     RENDER
  ========================================================= */

  return (
    <main className="prediction-page">

      {/* =================================================
          PAGE HEADER
      ================================================= */}

      <section className="prediction-header">

        <div className="prediction-eyebrow">
          <span className="eyebrow-dot" />
          AI-POWERED SALARY PREDICTION
        </div>

        <h1>
          Predict your{" "}
          <span>market value.</span>
        </h1>

        <p>
          Enter the job and employment details to generate
          a machine-learning based annual salary estimate.
        </p>

      </section>

      {/* =================================================
          ERROR MESSAGE
      ================================================= */}

      {error && (
        <div className="prediction-error">

          <AlertCircle size={18} />

          <span>{error}</span>

          <button
            type="button"
            onClick={() => setError("")}
            aria-label="Dismiss error"
          >
            <X size={16} />
          </button>

        </div>
      )}

      {/* =================================================
          MAIN PREDICTION AREA
      ================================================= */}

      <section className="prediction-layout">

        {/* =================================================
            LEFT — FORM
        ================================================= */}

        <form
          className="prediction-form-card"
          onSubmit={handlePredict}
        >

          {/* FORM HEADER */}

          <div className="form-card-header">

            <div>

              <span className="section-number">
                01
              </span>

              <h2>
                Job information
              </h2>

              <p>
                Tell us about the role and employment context.
              </p>

            </div>

            <div className="section-icon">
              <BriefcaseBusiness size={21} />
            </div>

          </div>

          <div className="form-divider" />

          {/* JOB TITLE */}

          <div className="form-field full">

            <label>
              Job Title
              <span className="required-mark">*</span>
            </label>

            <SearchableSelect
              name="jobTitle"
              value={form.jobTitle}
              options={jobTitles}
              placeholder="Select or search job title"
              icon={BriefcaseBusiness}
              onChange={handleChange}
              required
            />

            <small className="field-helper">
              Select the role that best matches the employee profile.
            </small>

          </div>

          {/* INDUSTRY */}

          <div className="form-field full">

            <label>
              Industry
              <span className="required-mark">*</span>
            </label>

            <div className="input-wrapper">

              <Building2 size={17} />

              <select
                id="industry"
                name="industry"
                value={form.industry}
                onChange={handleChange}
                required
              >

                <option value="">
                  Select industry
                </option>

                {industries.map((industry) => (
                  <option
                    key={industry}
                    value={industry}
                  >
                    {industry}
                  </option>
                ))}

              </select>

              <ChevronDown
                size={16}
                className="native-select-arrow"
              />

            </div>

          </div>

          {/* LOCATION + RESIDENCE */}

          <div className="form-row">

            <div className="form-field">

              <label>
                Company Location
                <span className="required-mark">*</span>
              </label>

              <SearchableSelect
                name="location"
                value={form.location}
                options={locations}
                placeholder="Select company location"
                icon={MapPin}
                onChange={handleChange}
                required
              />

            </div>

            <div className="form-field">

              <label>
                Employee Residence
                <span className="required-mark">*</span>
              </label>

              <SearchableSelect
                name="employeeResidence"
                value={form.employeeResidence}
                options={locations}
                placeholder="Select residence"
                icon={Home}
                onChange={handleChange}
                required
              />

            </div>

          </div>

          {/* EXPERIENCE + YEARS */}

          <div className="form-row">

            <div className="form-field">

              <label>
                Experience Level
                <span className="required-mark">*</span>
              </label>

              <div className="input-wrapper">

                <TrendingUp size={17} />

                <select
                  id="experienceLevel"
                  name="experienceLevel"
                  value={form.experienceLevel}
                  onChange={handleChange}
                  required
                >

                  <option value="">
                    Select level
                  </option>

                  {experienceLevels.map((level) => (
                    <option
                      key={level}
                      value={level}
                    >
                      {level}
                    </option>
                  ))}

                </select>

                <ChevronDown
                  size={16}
                  className="native-select-arrow"
                />

              </div>

            </div>

            <div className="form-field">

              <label>
                Years of Experience
                <span className="required-mark">*</span>
              </label>

              <div className="input-wrapper">

                <Clock3 size={17} />

                <input
                  id="yearsExperience"
                  name="yearsExperience"
                  type="number"
                  min="0"
                  max="60"
                  step="0.5"
                  placeholder="e.g. 5"
                  value={form.yearsExperience}
                  onChange={handleChange}
                  required
                />

              </div>

              <small className="field-helper">
                Enter 0 or more years.
              </small>

            </div>

          </div>

          {/* EDUCATION */}

          <div className="form-field full">

            <label>
              Education Level
              <span className="required-mark">*</span>
            </label>

            <div className="input-wrapper">

              <GraduationCap size={17} />

              <select
                id="educationLevel"
                name="educationLevel"
                value={form.educationLevel}
                onChange={handleChange}
                required
              >

                <option value="">
                  Select education
                </option>

                {educationLevels.map((education) => (
                  <option
                    key={education}
                    value={education}
                  >
                    {education}
                  </option>
                ))}

              </select>

              <ChevronDown
                size={16}
                className="native-select-arrow"
              />

            </div>

          </div>

          {/* EMPLOYMENT + WORK TYPE */}

          <div className="form-row">

            <div className="form-field">

              <label>
                Employment Type
                <span className="required-mark">*</span>
              </label>

              <div className="input-wrapper">

                <Users size={17} />

                <select
                  id="employmentType"
                  name="employmentType"
                  value={form.employmentType}
                  onChange={handleChange}
                  required
                >

                  <option value="">
                    Select type
                  </option>

                  {employmentTypes.map((type) => (
                    <option
                      key={type}
                      value={type}
                    >
                      {type}
                    </option>
                  ))}

                </select>

                <ChevronDown
                  size={16}
                  className="native-select-arrow"
                />

              </div>

            </div>

            <div className="form-field">

              <label>
                Work Type
                <span className="required-mark">*</span>
              </label>

              <div className="input-wrapper">

                <Monitor size={17} />

                <select
                  id="workType"
                  name="workType"
                  value={form.workType}
                  onChange={handleChange}
                  required
                >

                  <option value="">
                    Select work type
                  </option>

                  {workTypes.map((type) => (
                    <option
                      key={type}
                      value={type}
                    >
                      {type}
                    </option>
                  ))}

                </select>

                <ChevronDown
                  size={16}
                  className="native-select-arrow"
                />

              </div>

            </div>

          </div>

          {/* FORM ACTIONS */}

          <div className="form-actions">

            <button
              type="button"
              className="reset-button"
              onClick={handleReset}
              disabled={loading}
            >

              <RotateCcw size={16} />

              Reset

            </button>

            <button
              type="submit"
              className="predict-button"
              disabled={loading}
            >

              {loading ? (
                <>
                  <span className="button-loader" />

                  Analyzing Employee Profile...
                </>
              ) : (
                <>
                  Predict Salary

                  <ArrowRight size={17} />
                </>
              )}

            </button>

          </div>

        </form>

        {/* =================================================
            RIGHT — RESULT
        ================================================= */}

        <aside className="prediction-result-card">

          <div className="result-grid" />

          <div className="result-content">

            {/* RESULT ICON */}

            <div className="result-icon">
              <BrainCircuit size={30} />
            </div>

            <span className="result-label">
              ESTIMATED ANNUAL SALARY
            </span>

            {/* =================================================
                RESULT EXISTS
            ================================================= */}

            {prediction ? (
              <>

                {/* =================================================
                    USD PRIMARY RESULT
                ================================================= */}

                <div className="salary-currency-label">
                  <DollarSign size={16} />
                  United States Dollar
                </div>

                <div className="salary-value">
                  $
                  {formatUSD(prediction.salaryUSD)}
                </div>

                <div className="salary-period">
                  USD / year
                </div>

                {/* =================================================
                    INR SECONDARY RESULT
                ================================================= */}

                <div className="salary-currency-label">
                  <IndianRupee size={16} />
                  Indian Rupee
                </div>

                <div className="salary-value">
                  ₹{formatINR(prediction.salaryINR)}
                </div>

                <div className="salary-period">
                  INR / year
                </div>

                <div className="salary-conversion-card">
                  <div className="conversion-header">
                    <div className="conversion-currency-icon">
                      <DollarSign size={19} />
                    </div>

                  <div>
                  <span>USD EQUIVALENT</span>

                    <strong>
                      ${formatUSD(prediction.salaryUSD)}
                    </strong>
                  </div>
                </div>

                <div className="conversion-rate">
                  <span>Exchange rate</span>

                <strong>
                  1 USD ≈ ₹{prediction.exchangeRate}
                </strong>
              </div>
            </div>
                {/* =================================================
                    SUCCESS STATUS
                ================================================= */}

                <div className="result-status success">

                  <CheckCircle2 size={16} />

                  <div>

                    <strong>
                      Prediction completed
                    </strong>

                    <span>
                      Estimate generated from the submitted profile.
                    </span>

                  </div>

                </div>

                {/* =================================================
                    MODEL DETAILS
                ================================================= */}

                <div className="result-details">

                  <div>

                    <span>
                      Model
                    </span>

                    <strong>
                      Random Forest Regressor
                    </strong>

                  </div>

                  <div>

                    <span>
                      Primary Currency
                    </span>

                    <strong>
                      INR
                    </strong>

                  </div>

                </div>

                {/* =================================================
                    MACHINE LEARNING INFO
                ================================================= */}

                <div className="result-info">

                  <Sparkles size={18} />

                  <div>

                    <strong>
                      Powered by machine learning
                    </strong>

                    <p>
                      Estimate generated from patterns
                      learned from employment and salary data.
                    </p>

                  </div>

                </div>

              </>
            ) : (

              /* =================================================
                 EMPTY RESULT
              ================================================= */

              <>

                <h2 className="empty-result-title">

                  Your salary estimate
                  <br />
                  will appear here.

                </h2>

                <p className="empty-result-text">

                  Complete the job information and run
                  the prediction to see your estimated
                  annual compensation in USD and INR.

                </p>

                <div className="result-placeholder">

                  <Sparkles size={18} />

                  <div>

                    <strong>
                      Prediction ready
                    </strong>

                    <p>
                      Complete all required fields
                      to continue.
                    </p>

                  </div>

                </div>

              </>

            )}

          </div>

        </aside>

      </section>

      {/* =================================================
          FOOTER NOTE
      ================================================= */}

      <div className="prediction-note">

        <span>
          Salary estimates are generated using patterns
          learned from structured employment data.
        </span>

      </div>

    </main>
  );
}