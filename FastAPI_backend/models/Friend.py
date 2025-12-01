from sqlalchemy import (
    Column, Integer, String, SmallInteger, Text, DateTime, TIMESTAMP,
    ForeignKey, Enum, UniqueConstraint, CheckConstraint
)
from sqlalchemy.orm import declarative_base, relationship
from datetime import datetime

from database.DatabaseCreate import Base

class Friend(Base):
    __tablename__ = "friends"

    requester_id = Column(Integer, ForeignKey("users.user_id", onupdate="CASCADE", ondelete="CASCADE"), primary_key=True)
    addressee_id = Column(Integer, ForeignKey("users.user_id", onupdate="CASCADE", ondelete="CASCADE"), primary_key=True)
    status = Column(Enum("pending", "accepted", "declined"), nullable=False, default="pending")
    requested_at = Column(TIMESTAMP, nullable=False, default=datetime.utcnow)
    accepted_at = Column(DateTime, nullable=True)

    requester = relationship("User", foreign_keys=[requester_id], back_populates="friendships_requested")
    addressee = relationship("User", foreign_keys=[addressee_id], back_populates="friendships_received")

    __table_args__ = (
        CheckConstraint("requester_id <> addressee_id", name="chk_friends_self"),
    )

    def __repr__(self):
        return f"<Friend(requester={self.requester_id}, addressee={self.addressee_id}, status={self.status})>"