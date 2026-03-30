from datetime import datetime
from typing import Optional, Any
from pydantic import BaseModel

class ProjectBase(BaseModel):
    name: str
    description: Optional[str] = None

class ProjectCreate(ProjectBase):
    pass

class ProjectUpdate(ProjectBase):
    pass

class ProjectInDBBase(ProjectBase):
    id: int
    created_at: datetime
    updated_at: Optional[datetime] = None
    data_summary: Optional[Any] = None

    class Config:
        from_attributes = True

class Project(ProjectInDBBase):
    pass
