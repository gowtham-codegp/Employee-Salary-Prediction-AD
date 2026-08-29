from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routes.prediction import router as prediction_router


# =========================================================
# APP
# =========================================================

app = FastAPI(
    title="Employee Salary Prediction API",
    description="Machine Learning API for Employee Salary Prediction",
    version="1.0.0"
)


# =========================================================
# CORS
# =========================================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:5174",
        "http://127.0.0.1:5174",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# =========================================================
# HEALTH CHECK
# =========================================================

@app.get("/api/health", tags=["Health"])
def health():
    return {
        "status": "ok",
        "message": "Employee Salary Prediction API is running"
    }


# =========================================================
# ROOT
# =========================================================

@app.get("/", tags=["Health"])
def root():
    return {
        "message": "Employee Salary Prediction API",
        "docs": "/docs",
        "health": "/api/health"
    }


# =========================================================
# ROUTES
# =========================================================

app.include_router(
    prediction_router,
    prefix="/api",
    tags=["Salary Prediction"]
)