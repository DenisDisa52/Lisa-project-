from sqlalchemy import Column, Integer, String, Boolean, Text
from database import Base


class Exercise(Base):
    __tablename__ = "exercises"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), nullable=False, index=True)
    description = Column(Text, nullable=True)
    image_url = Column(String(500), nullable=True)
    muscle_group = Column(String(100), nullable=False)
    difficulty = Column(String(50), nullable=False)  # beginner, intermediate, pro
    equipment = Column(String(100), nullable=False)  # none, dumbbells, gym
    is_high_load = Column(Boolean, default=False)
