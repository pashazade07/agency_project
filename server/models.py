from sqlalchemy import Column, Integer, String, Text
from .database import Base

class Job(Base):
    __tablename__ = "jobs"
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, index=True)
    location = Column(String)
    type = Column(String)
    salary = Column(String)
    desc = Column(Text)

class Consultation(Base):
    __tablename__ = "consultations"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    email = Column(String)
    destination = Column(String)
