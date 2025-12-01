from sqlalchemy import (
    Column, Integer, String, SmallInteger, Text, DateTime, TIMESTAMP,
    ForeignKey, Enum, UniqueConstraint, CheckConstraint
)
from sqlalchemy.orm import declarative_base, relationship
from datetime import datetime

from database.DatabaseCreate import Base

class Movie(Base):
    __tablename__ = "movies"

    movie_id = Column(Integer, primary_key=True, autoincrement=True)
    title = Column(String(150), nullable=False)
    release_year = Column(SmallInteger)
    director = Column(String(100))
    genre = Column(String(50))
    description = Column(Text)
    poster_url = Column(String(255))
    created_by = Column(Integer, ForeignKey("users.user_id", onupdate="CASCADE", ondelete="SET NULL"))
    created_at = Column(TIMESTAMP, nullable=False, default=datetime.utcnow)

    creator = relationship("User", back_populates="movies")
    comments = relationship("Comment", back_populates="movie")
    favorites = relationship("Favorite", back_populates="movie")
    activities = relationship("Activity", back_populates="movie")

    def __repr__(self):
        return f"<Movie(title='{self.title}', year={self.release_year})>"