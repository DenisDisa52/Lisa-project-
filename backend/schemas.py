from pydantic import BaseModel
from typing import Optional, List


class ExerciseBase(BaseModel):
    name: str
    description: Optional[str] = None
    image_url: Optional[str] = None
    muscle_group: str
    difficulty: str
    equipment: str
    is_high_load: bool = False


class ExerciseCreate(ExerciseBase):
    pass


class ExerciseResponse(ExerciseBase):
    id: int

    class Config:
        from_attributes = True


class ExercisesResponse(BaseModel):
    exercises: List[ExerciseResponse]


class SyncHistoryRequest(BaseModel):
    workout_id: str
    exercises: List[str]
    completed_at: str
