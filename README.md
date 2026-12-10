# Business Pivot AI

# Site : https://business-pivot-ai.vercel.app/

**Intelligent Business Transformation Platform**

A deployable AI/ML mini-project aligned with the AI Lab experiments: data processing, regression, classification, clustering, local-search optimization, reasoning, and AI application development.

## Stack Used

- Frontend: React + Vite + Tailwind CSS + Recharts
- Backend: Python + FastAPI
- ML: scikit-learn
- Data: Pandas + NumPy
- Deployment: Vercel (frontend) + Render (backend)

## Modules Used

1. Data Analysis — Pandas / NumPy / charts
2. Revenue Prediction — Linear Regression
3. Business Risk — Decision Tree
4. Customer Segmentation — K-Means
5. Budget Optimization — Simulated Annealing
6. Business Reasoning — Forward Chaining
7. AI Assistant — lightweight NLP / intent routing

## Local setup

### Backend

```bash
cd backend
python -m venv .venv
# Windows PowerShell
.venv\Scripts\Activate.ps1
# macOS/Linux
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

API docs: http://localhost:8000/docs

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173

Create `frontend/.env` when the backend is deployed:

```env
VITE_API_URL=https://YOUR-BACKEND.onrender.com/api
```

## Deployment

### Backend → Render

Use `backend` as the service root. Build command:

```bash
pip install -r requirements.txt
```

Start command:

```bash
uvicorn app.main:app --host 0.0.0.0 --port $PORT
```

Set `FRONTEND_URL` to the deployed Vercel URL.

### Frontend → Vercel

Use `frontend` as the project root. Build command:

```bash
npm run build
```

Set:

```env
VITE_API_URL=https://YOUR-BACKEND.onrender.com/api
```

## Dataset

The active dataset is `backend/data/business_data.csv` and follows the agreed 11-column schema.

## Notes

- The optimization module uses an explicit project-level simulation objective so that the decision process is explainable.
- The AI Assistant works without an external API key. It can be extended with an LLM later.
- The uploaded dataset must contain the required 11 columns defined by the backend validator.

## CSV Upload
The Data Analysis page accepts a compatible CSV and refreshes the regression, classification, and clustering model caches automatically. The upload must contain all 11 required columns, at least 30 rows, unique `Customer_ID` values, valid numeric measures, and all three `Business_Risk` labels (`Low`, `Medium`, `High`).


## Production checklist

Before deployment, set the frontend `VITE_API_URL` to the public FastAPI base URL ending in `/api`, and set backend `FRONTEND_URL` to the public frontend URL. The frontend uses a dedicated backend health check and displays API status in the sidebar/header.

### Common Windows/Git Bash issue
If Vite reports that port 5173 is already in use, stop the older Vite process with `Ctrl+C`, or start the frontend on another port with `npm run dev -- --port 5174`. The backend remains on port 8000.

### Validate before deployment
1. Open `/docs` on the backend and verify FastAPI is reachable.
2. Open `/api/health` and confirm the JSON health response.
3. Run the frontend production build with `npm run build`.
4. Verify every AI module from the dashboard before pushing to GitHub.
