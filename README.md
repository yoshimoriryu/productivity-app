# Productivity App

Self-tracking app for productivity sessions, job applications, reminders, and calendar.

---

## Stack

- **Backend**: FastAPI + SQLAlchemy + PostgreSQL + Redis + Celery
- **Frontend**: React + Vite + TailwindCSS (coming Week 1 end)
- **LLM**: Ollama (Phase 2)

---

## Local Setup (WSL / Ubuntu)

### 1. Prerequisites

```bash
# Python 3.11+
python3 --version

# Install uv (fast Python package manager)
curl -LsSf https://astral.sh/uv/install.sh | sh
source $HOME/.local/bin/env  # or restart terminal

# Node 18+ (use nvm)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash
source ~/.bashrc
nvm install 18 && nvm use 18

# Docker Desktop (run on Windows side, accessible from WSL)
# Make sure "Use WSL 2 based engine" is on in Docker Desktop settings
docker --version
```

### 2. Clone & enter project

```bash
git clone <your-repo> productivity-app
cd productivity-app
```

### 3. Backend setup

```bash
# Create virtual environment and install deps with uv
uv venv
source .venv/bin/activate

uv pip install -e .

# Copy env file and edit SECRET_KEY
cp .env .env.local
# Edit .env and set a real SECRET_KEY:
# openssl rand -hex 32
```

### 4. Start Postgres + Redis

```bash
docker compose up -d

# Verify
docker compose ps
```

### 5. Init database

```bash
# Option A: auto-create tables (dev only)
# Tables are created on startup via Base.metadata.create_all()

# Option B: use Alembic (recommended for prod)
alembic init alembic
# Edit alembic/env.py to import your Base and models (see below)
alembic revision --autogenerate -m "initial"
alembic upgrade head
```

### 6. Run the backend

```bash
# Terminal 1 — API server
uvicorn backend.main:app --reload --port 8000

# Terminal 2 — Celery worker
celery -A backend.tasks.celery_app.celery_app worker --loglevel=info

# Terminal 3 — Celery beat (scheduler for reminders)
celery -A backend.tasks.celery_app.celery_app beat --loglevel=info
```

API docs available at: http://localhost:8000/api/docs

### 7. Frontend setup (coming after backend)

```bash
cd frontend
npm install
npm run dev
# Runs at http://localhost:5173
```

---

## Alembic env.py setup

In `alembic/env.py`, replace the target_metadata line with:

```python
import sys, os
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from backend.database import Base
from backend.models import *  # registers all models

target_metadata = Base.metadata
```

And load DATABASE_URL from env:

```python
from backend.core.config import settings
config.set_main_option("sqlalchemy.url", settings.database_url)
```

---

## Project Structure

```
productivity-app/
├── backend/
│   ├── main.py              # FastAPI entrypoint
│   ├── database.py          # SQLAlchemy engine + session
│   ├── core/
│   │   ├── config.py        # Settings from .env
│   │   └── security.py      # JWT + password hashing
│   ├── models/              # SQLAlchemy ORM models
│   ├── routers/             # API route handlers
│   ├── schemas/             # Pydantic request/response schemas
│   └── tasks/               # Celery tasks
├── frontend/                # React + Vite (Phase 2)
├── docker-compose.yml
├── pyproject.toml
├── alembic.ini
└── .env
```

---

## API Overview

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login, get JWT |
| GET | /api/auth/me | Current user |
| POST | /api/sessions | Create session |
| GET | /api/sessions | List sessions |
| PUT | /api/sessions/{id} | Update session |
| DELETE | /api/sessions/{id} | Delete session |
| POST | /api/jobs | Add job application |
| GET | /api/jobs?status=interview | List/filter jobs |
| PUT | /api/jobs/{id} | Update job status |
| DELETE | /api/jobs/{id} | Delete job |
| POST | /api/reminders | Create reminder |
| GET | /api/reminders | List reminders |

---

## Phase 2: Ollama LLM Observer

Install Ollama on WSL:
```bash
curl -fsSL https://ollama.com/install.sh | sh
ollama pull llama3
```

The observer will call `http://localhost:11434/api/chat` with your weekly
productivity data and return momentum feedback. No LangChain needed —
direct HTTP call to Ollama's local API.