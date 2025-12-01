from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

class CommentBase(BaseModel):
    movie_id: int
    content: str
    parent_username: Optional[int] = None
class CommentCreate(BaseModel):
    movie_id: int
    user_id: int
    content: str
    parent_id: Optional[int] = None
    created_at: Optional[datetime] = None
class CommentOut(BaseModel):
    comment_id: int
    username: str
    user_avatar: str | None = None
    content: str
    created_at: datetime | None = None
    replies: List["CommentOut"] = []

    class Config:
        orm_mode = True
