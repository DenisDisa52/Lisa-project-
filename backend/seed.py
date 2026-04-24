"""
Seed script to populate the database with 20-30 diverse exercises.
Run this after migrations: python seed.py
"""

from sqlalchemy.orm import Session
from database import SessionLocal, engine
from models import Exercise, Base

# Create tables if they don't exist
Base.metadata.create_all(bind=engine)


exercises_data = [
    # Warm-up / Light exercises (is_high_load=False)
    {
        "name": "Jumping Jacks",
        "description": "Stand with feet together, jump while spreading legs and raising arms overhead.",
        "image_url": "https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?w=400",
        "muscle_group": "Full Body",
        "difficulty": "beginner",
        "equipment": "none",
        "is_high_load": False,
    },
    {
        "name": "Arm Circles",
        "description": "Extend arms to sides and make circular motions, gradually increasing size.",
        "image_url": "https://images.unsplash.com/photo-1571019613454-1cb2f99b2dfe?w=400",
        "muscle_group": "Shoulders",
        "difficulty": "beginner",
        "equipment": "none",
        "is_high_load": False,
    },
    {
        "name": "High Knees",
        "description": "Run in place while lifting knees as high as possible.",
        "image_url": "https://images.unsplash.com/photo-1434596922112-19c563067271?w=400",
        "muscle_group": "Legs",
        "difficulty": "beginner",
        "equipment": "none",
        "is_high_load": False,
    },
    {
        "name": "Torso Twists",
        "description": "Stand with feet shoulder-width apart, rotate torso left and right.",
        "image_url": "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400",
        "muscle_group": "Core",
        "difficulty": "beginner",
        "equipment": "none",
        "is_high_load": False,
    },
    # Main exercises - No equipment
    {
        "name": "Push-ups",
        "description": "Lower body until chest nearly touches floor, then push back up.",
        "image_url": "https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=400",
        "muscle_group": "Chest",
        "difficulty": "beginner",
        "equipment": "none",
        "is_high_load": True,
    },
    {
        "name": "Bodyweight Squats",
        "description": "Lower hips back and down as if sitting, keep chest up.",
        "image_url": "https://images.unsplash.com/photo-1574680096141-1cddd32e04ca?w=400",
        "muscle_group": "Legs",
        "difficulty": "beginner",
        "equipment": "none",
        "is_high_load": True,
    },
    {
        "name": "Lunges",
        "description": "Step forward with one leg, lower hips until both knees are bent at 90 degrees.",
        "image_url": "https://images.unsplash.com/photo-1434596922112-19c563067271?w=400",
        "muscle_group": "Legs",
        "difficulty": "intermediate",
        "equipment": "none",
        "is_high_load": True,
    },
    {
        "name": "Plank",
        "description": "Hold a push-up position, keeping body straight from head to heels.",
        "image_url": "https://images.unsplash.com/photo-1566241440091-ec10de8dbd5d?w=400",
        "muscle_group": "Core",
        "difficulty": "beginner",
        "equipment": "none",
        "is_high_load": False,
    },
    {
        "name": "Mountain Climbers",
        "description": "In plank position, alternate bringing knees toward chest rapidly.",
        "image_url": "https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?w=400",
        "muscle_group": "Full Body",
        "difficulty": "intermediate",
        "equipment": "none",
        "is_high_load": False,
    },
    {
        "name": "Burpees",
        "description": "Drop into squat, kick feet back to plank, do push-up, jump feet forward, jump up.",
        "image_url": "https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?w=400",
        "muscle_group": "Full Body",
        "difficulty": "pro",
        "equipment": "none",
        "is_high_load": True,
    },
    {
        "name": "Glute Bridges",
        "description": "Lie on back, lift hips toward ceiling squeezing glutes.",
        "image_url": "https://images.unsplash.com/photo-1571019613454-1cb2f99b2dfe?w=400",
        "muscle_group": "Glutes",
        "difficulty": "beginner",
        "equipment": "none",
        "is_high_load": False,
    },
    {
        "name": "Tricep Dips",
        "description": "Using a chair or bench, lower body by bending elbows, then push back up.",
        "image_url": "https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=400",
        "muscle_group": "Arms",
        "difficulty": "intermediate",
        "equipment": "none",
        "is_high_load": True,
    },
    # Dumbbell exercises
    {
        "name": "Dumbbell Bicep Curls",
        "description": "Hold dumbbells at sides, curl weights up toward shoulders.",
        "image_url": "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400",
        "muscle_group": "Arms",
        "difficulty": "beginner",
        "equipment": "dumbbells",
        "is_high_load": False,
    },
    {
        "name": "Dumbbell Shoulder Press",
        "description": "Press dumbbells overhead from shoulder height.",
        "image_url": "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400",
        "muscle_group": "Shoulders",
        "difficulty": "intermediate",
        "equipment": "dumbbells",
        "is_high_load": True,
    },
    {
        "name": "Dumbbell Rows",
        "description": "Bend over, pull dumbbell up toward hip, squeeze back muscles.",
        "image_url": "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400",
        "muscle_group": "Back",
        "difficulty": "intermediate",
        "equipment": "dumbbells",
        "is_high_load": True,
    },
    {
        "name": "Goblet Squats",
        "description": "Hold dumbbell at chest, perform squat with proper form.",
        "image_url": "https://images.unsplash.com/photo-1574680096141-1cddd32e04ca?w=400",
        "muscle_group": "Legs",
        "difficulty": "intermediate",
        "equipment": "dumbbells",
        "is_high_load": True,
    },
    {
        "name": "Dumbbell Lunges",
        "description": "Hold dumbbells at sides, perform walking or stationary lunges.",
        "image_url": "https://images.unsplash.com/photo-1434596922112-19c563067271?w=400",
        "muscle_group": "Legs",
        "difficulty": "intermediate",
        "equipment": "dumbbells",
        "is_high_load": True,
    },
    {
        "name": "Russian Twists",
        "description": "Sit leaning back, rotate torso side to side holding weight.",
        "image_url": "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400",
        "muscle_group": "Core",
        "difficulty": "intermediate",
        "equipment": "dumbbells",
        "is_high_load": False,
    },
    # Gym equipment exercises
    {
        "name": "Pull-ups",
        "description": "Hang from bar, pull body up until chin clears bar.",
        "image_url": "https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=400",
        "muscle_group": "Back",
        "difficulty": "pro",
        "equipment": "gym",
        "is_high_load": True,
    },
    {
        "name": "Lat Pulldowns",
        "description": "Pull bar down to upper chest, squeeze lats.",
        "image_url": "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400",
        "muscle_group": "Back",
        "difficulty": "intermediate",
        "equipment": "gym",
        "is_high_load": True,
    },
    {
        "name": "Leg Press",
        "description": "Push weighted platform away using legs.",
        "image_url": "https://images.unsplash.com/photo-1574680096141-1cddd32e04ca?w=400",
        "muscle_group": "Legs",
        "difficulty": "intermediate",
        "equipment": "gym",
        "is_high_load": True,
    },
    {
        "name": "Cable Flyes",
        "description": "Using cable machine, bring handles together in front of chest.",
        "image_url": "https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=400",
        "muscle_group": "Chest",
        "difficulty": "intermediate",
        "equipment": "gym",
        "is_high_load": False,
    },
    # Cool-down / Stretching exercises
    {
        "name": "Hamstring Stretch",
        "description": "Sit with one leg extended, reach toward toes.",
        "image_url": "https://images.unsplash.com/photo-1544367563-12123d8965cd?w=400",
        "muscle_group": "Legs",
        "difficulty": "beginner",
        "equipment": "none",
        "is_high_load": False,
    },
    {
        "name": "Quad Stretch",
        "description": "Stand on one leg, pull other foot toward glutes.",
        "image_url": "https://images.unsplash.com/photo-1544367563-12123d8965cd?w=400",
        "muscle_group": "Legs",
        "difficulty": "beginner",
        "equipment": "none",
        "is_high_load": False,
    },
    {
        "name": "Child's Pose",
        "description": "Kneel, sit back on heels, extend arms forward on ground.",
        "image_url": "https://images.unsplash.com/photo-1544367563-12123d8965cd?w=400",
        "muscle_group": "Full Body",
        "difficulty": "beginner",
        "equipment": "none",
        "is_high_load": False,
    },
    {
        "name": "Cat-Cow Stretch",
        "description": "On all fours, alternate between arching and rounding back.",
        "image_url": "https://images.unsplash.com/photo-1544367563-12123d8965cd?w=400",
        "muscle_group": "Back",
        "difficulty": "beginner",
        "equipment": "none",
        "is_high_load": False,
    },
    {
        "name": "Shoulder Stretch",
        "description": "Pull one arm across chest with opposite hand.",
        "image_url": "https://images.unsplash.com/photo-1571019613454-1cb2f99b2dfe?w=400",
        "muscle_group": "Shoulders",
        "difficulty": "beginner",
        "equipment": "none",
        "is_high_load": False,
    },
]


def seed_database():
    db = SessionLocal()
    try:
        # Check if already seeded
        existing_count = db.query(Exercise).count()
        if existing_count > 0:
            print(f"Database already contains {existing_count} exercises. Skipping seed.")
            return
        
        # Insert all exercises
        for exercise_data in exercises_data:
            exercise = Exercise(**exercise_data)
            db.add(exercise)
        
        db.commit()
        print(f"Successfully seeded {len(exercises_data)} exercises!")
        
    except Exception as e:
        db.rollback()
        print(f"Error seeding database: {e}")
        raise
    finally:
        db.close()


if __name__ == "__main__":
    seed_database()
