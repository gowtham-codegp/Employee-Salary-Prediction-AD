from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field

from services.model_service import predict_salary


router = APIRouter()


# =========================================================
# REQUEST MODEL
# =========================================================

class SalaryPredictionRequest(BaseModel):

    experience_level: str = Field(
        ...,
        example="SE",
        description="Experience level: EN, MI, SE, EX"
    )

    employment_type: str = Field(
        ...,
        example="FT",
        description="Employment type"
    )

    company_location: str = Field(
        ...,
        example="US",
        description="Company location country code"
    )

    company_size: str = Field(
        ...,
        example="M",
        description="Company size: S, M, L"
    )

    employee_residence: str = Field(
        ...,
        example="US",
        description="Employee residence country code"
    )

    remote_ratio: float = Field(
        ...,
        example=100,
        description="Remote work ratio: 0, 50 or 100"
    )

    education_required: str = Field(
        ...,
        example="Bachelor's",
        description="Required education level"
    )

    years_experience: float = Field(
        ...,
        example=5,
        ge=0,
        description="Years of professional experience"
    )

    industry: str = Field(
        ...,
        example="Technology",
        description="Industry"
    )

    job_description_length: float = Field(
        ...,
        example=1200,
        ge=0,
        description="Length of job description"
    )

    benefits_score: float = Field(
        ...,
        example=7.5,
        ge=0,
        description="Benefits score"
    )


# =========================================================
# RESPONSE MODEL
# =========================================================

class SalaryPredictionResponse(BaseModel):

    prediction: float

    currency: str = "USD"

    prediction_inr: float

    inr_currency: str = "INR"

    exchange_rate: float


# =========================================================
# PREDICT API
# =========================================================

@router.post(
    "/predict",
    response_model=SalaryPredictionResponse,
    summary="Predict Employee Salary",
    description=(
        "Predict employee salary using the trained "
        "Random Forest model and return USD and INR values."
    )
)
def predict_salary_api(data: SalaryPredictionRequest):

    try:

        # -------------------------------------------------
        # Convert Pydantic model into dictionary
        # -------------------------------------------------

        input_data = data.model_dump()

        # -------------------------------------------------
        # Run ML prediction
        # -------------------------------------------------

        result = predict_salary(input_data)

        usd_salary = round(float(result), 2)

        # -------------------------------------------------
        # USD → INR conversion
        #
        # Keep this value in one place so it can be
        # easily changed later.
        # -------------------------------------------------

        USD_TO_INR = 88.0

        inr_salary = round(
            usd_salary * USD_TO_INR,
            2
        )

        # -------------------------------------------------
        # API response
        # -------------------------------------------------

        return {
            "prediction": usd_salary,
            "currency": "USD",

            "prediction_inr": inr_salary,
            "inr_currency": "INR",

            "exchange_rate": USD_TO_INR
        }

    except Exception as e:

        raise HTTPException(
            status_code=500,
            detail=f"Prediction failed: {str(e)}"
        )