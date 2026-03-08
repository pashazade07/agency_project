from pydantic import BaseModel
from typing import Optional

class JobBase(BaseModel):
    title: str
    location: str
    type: str
    salary: str
    desc: str

class Job(JobBase):
    id: int

    class Config:
        orm_mode = True

class ConsultationBase(BaseModel):
    name: str
    email: str
    destination: str

class ConsultationCreate(ConsultationBase):
    pass

class ConsultationResponse(BaseModel):
    message: str
