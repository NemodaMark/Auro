from sqlalchemy import (
    Column, Integer, String, SmallInteger, Text, DateTime, TIMESTAMP,Boolean,
    ForeignKey, Enum, UniqueConstraint, CheckConstraint
)
from sqlalchemy.orm import declarative_base, relationship
from datetime import datetime
from database.DatabaseCreate import Base

class AccountValidate(Base):
    __tablename__ = 'account_validate'
    id = Column(Integer, primary_key=True, autoincrement=True)
    user_id = Column(Integer, nullable=False)
    is_verified = Column(Boolean, nullable=False, default=False)
    verify_token = Column(String(64), nullable=True)