from sqlalchemy import (
    Column, Integer, String, SmallInteger, Text, DateTime, TIMESTAMP,
    ForeignKey, Enum, UniqueConstraint, CheckConstraint,Boolean
)
from sqlalchemy.orm import declarative_base, relationship
from datetime import datetime
from database.DatabaseCreate import Base

class RefreshToken(Base):
    __tablename__ = 'refresh_token'
    refresh_ID = Column(String(255), primary_key=True, nullable=False)
    user_id = Column(Integer, nullable=False)
    expires_at = Column(DateTime, nullable=False)
    revoked = Column(Boolean, nullable=False)