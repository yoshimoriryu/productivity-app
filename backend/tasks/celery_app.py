from celery import Celery
from backend.core.config import settings

celery_app = Celery(
    "productivity",
    broker=settings.celery_broker_url,
    backend=settings.celery_result_backend,
)

celery_app.conf.beat_schedule = {
    "check-reminders-every-minute": {
        "task": "backend.tasks.reminders.check_reminders",
        "schedule": 60.0,  # every 60 seconds
    },
}
celery_app.conf.timezone = "UTC"