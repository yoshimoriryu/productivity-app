from datetime import datetime, timezone
from backend.tasks.celery_app import celery_app


@celery_app.task
def check_reminders():
    """Check for due reminders and send notifications."""
    from backend.database import SessionLocal
    from backend.models.reminder import Reminder

    db = SessionLocal()
    try:
        now = datetime.now(timezone.utc)
        due = db.query(Reminder).filter(
            Reminder.remind_at <= now,
            Reminder.is_sent == False,
        ).all()

        for reminder in due:
            # TODO: wire up real email/push notification here
            print(f"[REMINDER] User {reminder.user_id}: {reminder.title}")
            reminder.is_sent = True

        db.commit()
        return f"Processed {len(due)} reminders"
    finally:
        db.close()