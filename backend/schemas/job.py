from datetime import datetime
from typing import Optional
from pydantic import BaseModel
from backend.models.job import JobStatus


class JobCreate(BaseModel):
    company_name: str
    position: str
    status: JobStatus = JobStatus.saved
    applied_date: Optional[datetime] = None
    notes: Optional[str] = None
    job_link: Optional[str] = None


class JobUpdate(BaseModel):
    company_name: Optional[str] = None
    position: Optional[str] = None
    status: Optional[JobStatus] = None
    applied_date: Optional[datetime] = None
    notes: Optional[str] = None
    job_link: Optional[str] = None


class JobOut(BaseModel):
    id: int
    user_id: int
    company_name: str
    position: str
    status: JobStatus
    applied_date: Optional[datetime]
    notes: Optional[str]
    job_link: Optional[str]
    updated_at: datetime

    model_config = {"from_attributes": True}