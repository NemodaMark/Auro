from sqlalchemy import (
    Column, Integer, String, SmallInteger, Text, DateTime, TIMESTAMP,
    ForeignKey, Enum, UniqueConstraint, CheckConstraint
)
from sqlalchemy.orm import declarative_base, relationship
from datetime import datetime

from database.DatabaseCreate import Base

class Comment(Base):
    __tablename__ = "comments"

    comment_id = Column(Integer, primary_key=True, autoincrement=True)
    movie_id = Column(Integer, ForeignKey("movies.movie_id", onupdate="CASCADE", ondelete="CASCADE"))
    parent_id = Column(Integer, ForeignKey("comments.comment_id", onupdate="CASCADE", ondelete="CASCADE"), nullable=True)
    user_id = Column(Integer, ForeignKey("users.user_id", onupdate="CASCADE", ondelete="CASCADE"))
    content = Column(Text, nullable=False)
    created_at = Column(TIMESTAMP, nullable=False, default=datetime.utcnow)
    movie = relationship("Movie", back_populates="comments")
    user = relationship("User", back_populates="comments")
    replies = relationship("Comment", backref='parent', remote_side=[comment_id])

    def __repr__(self):
        return f"<Comment(user_id={self.user_id}, movie_id={self.movie_id})>"