from sqlalchemy import (
    Column, Integer, String, SmallInteger, Text, DateTime, TIMESTAMP,
    ForeignKey, Enum, UniqueConstraint, CheckConstraint
)
from sqlalchemy.orm import declarative_base, relationship
from datetime import datetime
from database.DatabaseCreate import Base

class Activity(Base):
    __tablename__ = "activities"

    activity_id = Column(Integer, primary_key=True, autoincrement=True)
    user_id = Column(Integer, ForeignKey("users.user_id", onupdate="CASCADE", ondelete="CASCADE"))
    type = Column(Enum("comment", "favorite", "friendship"), nullable=False)
    target_movie_id = Column(Integer, ForeignKey("movies.movie_id", onupdate="CASCADE", ondelete="SET NULL"))
    target_user_id = Column(Integer, ForeignKey("users.user_id", onupdate="CASCADE", ondelete="SET NULL"))
    created_at = Column(TIMESTAMP, nullable=False, default=datetime.now)

    user = relationship("User", back_populates="activities",foreign_keys=[user_id])
    movie = relationship("Movie", back_populates="activities")
    target_user = relationship("User", foreign_keys=[target_user_id])

    def __repr__(self):
        return f"<Activity(user_id={self.user_id}, type={self.type})>"