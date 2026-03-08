from sqlalchemy.orm import Session
import server.models as models
from server.database import SessionLocal, engine

models.Base.metadata.create_all(bind=engine)

def seed_db():
    db = SessionLocal()
    
    if db.query(models.Job).count() > 0:
        print("Database already seeded.")
        return

    jobs = [
        models.Job(title='Software Engineer', location='Berlin, Germany', type='Full-time', salary='€60k - €80k', desc='Join a fast-growing tech startup and build scalable systems.'),
        models.Job(title='Healthcare Assistant', location='London, UK', type='Contract', salary='£25k - £30k', desc='Providing excellent care in leading hospitals and clinics.'),
        models.Job(title='Construction Manager', location='Dubai, UAE', type='Full-time', salary='15k - 20k AED/mo', desc='Overseeing large-scale commercial builds in prime areas.'),
        models.Job(title='Hotel Receptionist', location='Antalya, Turkey', type='Seasonal', salary='Competitive', desc='5-star luxury resort looking for multilingual staff.'),
    ]
    
    for job in jobs:
        db.add(job)
    
    db.commit()
    print("Database seeded with fresh jobs.")

if __name__ == "__main__":
    seed_db()
