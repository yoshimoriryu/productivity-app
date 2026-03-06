from datetime import datetime
from typing import Optional
from pydantic import BaseModel


class SessionCreate(BaseModel):
    title: str
    category: str
    start_time: datetime
    end_time: Optional[datetime] = None
    duration_minutes: Optional[int] = None
    notes: Optional[str] = None


class SessionUpdate(BaseModel):
    title: Optional[str] = None
    category: Optional[str] = None
    end_time: Optional[datetime] = None
    duration_minutes: Optional[int] = None
    notes: Optional[str] = None


class SessionOut(BaseModel):
    id: int
    user_id: int
    title: str
    category: str
    start_time: datetime
    end_time: Optional[datetime]
    duration_minutes: Optional[int]
    notes: Optional[str]
    created_at: datetime

    model_config = {"from_attributes": True}