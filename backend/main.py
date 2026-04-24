from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List

from database import get_db, engine, Base
from models import Exercise
from schemas import ExerciseResponse, ExercisesResponse, SyncHistoryRequest

# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Trainix API", description="Smart Fitness Application Backend")

# CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/exercises", response_model=ExercisesResponse)
def get_exercises(db: Session = Depends(get_db)):
    """Returns the full list of exercises from the database."""
    exercises = db.query(Exercise).all()
    return {"exercises": exercises}


@app.post("/api/sync-history")
def sync_history(request: SyncHistoryRequest, db: Session = Depends(get_db)):
    """
    Accepts completed workouts (mock endpoint for demonstration).
    In a real app, this would save to a workouts table.
    """
    # Mock implementation - just log and return success
    print(f"Received workout: {request.workout_id} with {len(request.exercises)} exercises")
    return {"status": "success", "message": "Workout synced successfully"}


@app.get("/health")
def health_check():
    """Health check endpoint."""
    return {"status": "healthy", "service": "trainix-backend"}
