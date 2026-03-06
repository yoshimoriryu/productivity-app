from datetime import datetime
from typing import Optional
from pydantic import BaseModel


class ReminderCreate(BaseModel):
    title: str
    description: Optional[str] = None
    remind_at: datetime


class ReminderOut(BaseModel):
    id: int
    user_id: int
    title: str
    description: Optional[str]
    remind_at: datetime
    is_sent: bool
    created_at: datetime

    model_config = {"from_attributes": True}