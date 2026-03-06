from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from backend.core.config import settings
from backend.database import engine
from backend.models import *  # noqa: F401 — registers all models with Base
from backend.database import Base

from backend.routers import auth, sessions, jobs, reminders

# Create tables (use Alembic for production migrations)
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Productivity App API",
    version="0.1.0",
    docs_url="/api/docs",
    redoc_url="/api/redoc",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.frontend_origin],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(sessions.router)
app.include_router(jobs.router)
app.include_router(reminders.router)


@app.get("/api/health")
def health():
    return {"status": "ok"}