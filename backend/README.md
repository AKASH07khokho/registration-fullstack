
# Backend (Flask)

## Quick start
```bash
cd backend
python -m venv .venv
# Windows: .venv\Scripts\activate
# macOS/Linux:
source .venv/bin/activate

pip install -r requirements.txt
# Optionally copy .env.example to .env and edit
python app.py
```

The API will start at http://localhost:5000. Endpoints:
- GET /api/health
- POST /api/register  (JSON: { name, password })
