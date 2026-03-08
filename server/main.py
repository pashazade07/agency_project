from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List

from . import models, schemas
from .database import SessionLocal, engine

# Create the database tables
models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="Agency Web API")

# Allow requests from Vite dev server
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173", "*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.get("/")
def read_root():
    return {"message": "Welcome to the Agency API"}

@app.get("/api/jobs", response_model=List[schemas.Job])
def get_jobs(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    jobs = db.query(models.Job).offset(skip).limit(limit).all()
    return jobs

@app.post("/api/jobs", response_model=schemas.Job)
def create_job(job: schemas.JobBase, db: Session = Depends(get_db)):
    db_job = models.Job(**job.dict())
    db.add(db_job)
    db.commit()
    db.refresh(db_job)
    return db_job

@app.get("/api/services")
def get_services():
    return [
        {"id": 1, "title": "Tourist Visas", "desc": "Quick and reliable tourist visa processing."},
        {"id": 2, "title": "Work Permits", "desc": "Comprehensive assistance with international work authorizations."},
        {"id": 3, "title": "Consultation", "desc": "1-on-1 expert session to plan your move or trip perfectly."},
    ]

@app.post("/api/consultations", response_model=schemas.ConsultationResponse)
def create_consultation(consultation: schemas.ConsultationCreate, db: Session = Depends(get_db)):
    db_consultation = models.Consultation(**consultation.dict())
    db.add(db_consultation)
    db.commit()
    return {"message": "Consultation request received. Our experts will contact you soon."}
