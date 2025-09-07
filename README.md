
# Registration Full-Stack (React + Flask + SQLite)

A minimal full-stack starter with a Registration form.

## Project structure
```
registration-fullstack/
├── backend/               # Flask API
│   ├── app.py
│   ├── requirements.txt
│   ├── .env.example
│   └── README.md
└── frontend/              # React (Vite)
    ├── index.html
    ├── vite.config.js
    ├── package.json
    ├── src/
    │   ├── main.jsx
    │   ├── App.jsx
    │   └── components/RegistrationForm.jsx
    ├── .env.example
    └── README.md
```

## Run everything locally
1) Start the backend
```bash
cd backend
python -m venv .venv
# Windows: .venv\Scripts\activate
# macOS/Linux:
source .venv/bin/activate
pip install -r requirements.txt
# (Optional) cp .env.example .env
python app.py
```

2) Start the frontend
```bash
cd frontend
npm install
npm run dev
```

Visit http://localhost:5173 and register a new user.
