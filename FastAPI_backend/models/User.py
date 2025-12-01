from sqlalchemy import (
    Column, Integer, String, SmallInteger, Text, DateTime, TIMESTAMP,
    ForeignKey, Enum, UniqueConstraint, CheckConstraint
)
from sqlalchemy.orm import declarative_base, relationship
from datetime import datetime

from database.DatabaseCreate import Base

class User(Base):
    __tablename__ = "users"

    user_id = Column(Integer, primary_key=True, autoincrement=True)
    username = Column(String(50), nullable=False, unique=True)
    email = Column(String(100), nullable=False, unique=True)
    password_hash = Column(String(255), nullable=False)
    avatar_url = Column(String(255))
    bio = Column(Text)
    role_id = Column(Integer, ForeignKey("roles.role_id", onupdate="CASCADE", ondelete="RESTRICT"), default=1)
    created_at = Column(TIMESTAMP, nullable=False, default=datetime.utcnow)
    deleted_at = Column(DateTime, nullable=True)

    # Kapcsolatok
    role = relationship("Role", back_populates="users")
    movies = relationship("Movie", back_populates="creator")
    comments = relationship("Comment", back_populates="user")
    favorites = relationship("Favorite", back_populates="user")
    activities = relationship("Activity", back_populates="user",foreign_keys="Activity.user_id")

    sent_messages = relationship("Message", foreign_keys="Message.sender_id", back_populates="sender")
    received_messages = relationship("Message", foreign_keys="Message.receiver_id", back_populates="receiver")

    friendships_requested = relationship(
        "Friend",
        foreign_keys="Friend.requester_id",
        back_populates="requester"
    )
    friendships_received = relationship(
        "Friend",
        foreign_keys="Friend.addressee_id",
        back_populates="addressee"
    )

    def __repr__(self):
        return f"<User(username='{self.username}', email='{self.email}')>"
