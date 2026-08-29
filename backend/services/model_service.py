from pathlib import Path

import joblib
import pandas as pd


# =========================================================
# MODEL PATH
# =========================================================

BASE_DIR = Path(__file__).resolve().parent.parent.parent

MODEL_PATH = BASE_DIR / "model" / "salary_model.pkl"


# =========================================================
# LOAD MODEL
# =========================================================

try:

    model = joblib.load(MODEL_PATH)

    print("Salary model loaded successfully!")
    print(f"Model path: {MODEL_PATH}")

except Exception as e:

    model = None

    print("Failed to load salary model!")
    print(f"Error: {e}")


# =========================================================
# MODEL FEATURES
# =========================================================

MODEL_FEATURES = [
    "experience_level",
    "employment_type",
    "company_location",
    "company_size",
    "employee_residence",
    "remote_ratio",
    "education_required",
    "years_experience",
    "industry",
    "job_description_length",
    "benefits_score"
]


# =========================================================
# PREDICTION
# =========================================================

def predict_salary(data: dict):

    if model is None:

        raise RuntimeError(
            "Salary model is not loaded. "
            "Check model/salary_model.pkl"
        )


    # -----------------------------------------------------
    # Check required fields
    # -----------------------------------------------------

    missing_fields = [
        field
        for field in MODEL_FEATURES
        if field not in data
    ]

    if missing_fields:

        raise ValueError(
            f"Missing required fields: {missing_fields}"
        )


    # -----------------------------------------------------
    # Create DataFrame
    # -----------------------------------------------------

    input_data = {
        feature: data[feature]
        for feature in MODEL_FEATURES
    }

    df = pd.DataFrame([input_data])


    # -----------------------------------------------------
    # Prediction
    # -----------------------------------------------------

    prediction = model.predict(df)


    # -----------------------------------------------------
    # Return salary
    # -----------------------------------------------------

    return float(prediction[0])