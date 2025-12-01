from sqlalchemy import (
    Column, Integer, String, SmallInteger, Text, DateTime, TIMESTAMP,
    ForeignKey, Enum, UniqueConstraint, CheckConstraint
)
from sqlalchemy.orm import declarative_base, relationship
from datetime import datetime

from database.DatabaseCreate import Base

class Favorite(Base):
    __tablename__ = "favorites"

    user_id = Column(Integer, ForeignKey("users.user_id", onupdate="CASCADE", ondelete="CASCADE"), primary_key=True)
    movie_id = Column(Integer, ForeignKey("movies.movie_id", onupdate="CASCADE", ondelete="CASCADE"), primary_key=True)
    added_at = Column(TIMESTAMP, nullable=False, default=datetime.utcnow)

    user = relationship("User", back_populates="favorites")
    movie = relationship("Movie", back_populates="favorites")

    def __repr__(self):
        return f"<Favorite(user_id={self.user_id}, movie_id={self.movie_id})>"