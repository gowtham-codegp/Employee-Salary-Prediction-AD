# from fastapi import FastAPI
# from fastapi.middleware.cors import CORSMiddleware

# from routes.prediction import router as prediction_router


# # =========================================================
# # APP
# # =========================================================

# app = FastAPI(
#     title="Employee Salary Prediction API",
#     description="Machine Learning API for Employee Salary Prediction",
#     version="1.0.0"
# )


# # =========================================================
# # CORS
# # =========================================================

# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=[
#         "http://localhost:5173",
#         "http://127.0.0.1:5173",
#         "http://localhost:5174",
#         "http://127.0.0.1:5174",
#     ],
#     allow_credentials=True,
#     allow_methods=["*"],
#     allow_headers=["*"],
# )


# # =========================================================
# # HEALTH CHECK
# # =========================================================

# @app.get("/api/health", tags=["Health"])
# def health():
#     return {
#         "status": "ok",
#         "message": "Employee Salary Prediction API is running"
#     }


# # =========================================================
# # ROOT
# # =========================================================

# @app.get("/", tags=["Health"])
# def root():
#     return {
#         "message": "Employee Salary Prediction API",
#         "docs": "/docs",
#         "health": "/api/health"
#     }


# # =========================================================
# # ROUTES
# # =========================================================

# app.include_router(
#     prediction_router,
#     prefix="/api",
#     tags=["Salary Prediction"]
# )


















from pathlib import Path

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse

from routes.prediction import router as prediction_router


# =========================================================
# PATHS
# =========================================================

BASE_DIR = Path(__file__).resolve().parent
FRONTEND_DIR = BASE_DIR.parent / "frontend" / "dist"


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
    allow_origins=["*"],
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
# API ROOT
# =========================================================

@app.get("/api", tags=["Health"])
def api_root():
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


# =========================================================
# FRONTEND
# =========================================================

@app.get("/", include_in_schema=False)
async def serve_frontend():
    return FileResponse(FRONTEND_DIR / "index.html")


# =========================================================
# REACT ROUTER FALLBACK
# =========================================================

@app.get("/{full_path:path}", include_in_schema=False)
async def frontend_routes(full_path: str):

    # Never interfere with API routes
    if full_path.startswith("api/"):
        return {"detail": "Not Found"}

    requested_file = FRONTEND_DIR / full_path

    if requested_file.is_file():
        return FileResponse(requested_file)

    return FileResponse(FRONTEND_DIR / "index.html")
