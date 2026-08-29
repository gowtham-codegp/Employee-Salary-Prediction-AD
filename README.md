# Employee Salary Prediction — V2

Modern full-stack version of the Employee Salary Prediction project.

## Stack
- Frontend: React + Vite + Recharts
- Backend: FastAPI
- ML: Python + Scikit-learn
- Model: salary_model.pkl

## Run Frontend
```bash
cd frontend
npm install
npm run dev
```

## Run Backend
Open another terminal:
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

Frontend: http://localhost:5173
Backend: http://127.0.0.1:8000

## Important
Copy your original trained `salary_model.pkl` into the `model` folder.
The included API has a demo fallback so the frontend can be tested before the
real model is connected.
