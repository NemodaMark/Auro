from fastapi import UploadFile, File, Form, Depends, Request,HTTPException
from sqlalchemy import select, exists
from sqlalchemy.ext.asyncio import AsyncSession
from models.Comment import Comment
from models.User import User
from schemas.Comment import CommentOut,CommentCreate,CommentBase
import os
from dotenv import load_dotenv
from urllib.parse import urljoin
from datetime import datetime

load_dotenv()

async def all_comments(db: AsyncSession, movie_id: int):
    stmt = select(Comment).where(Comment.movie_id == movie_id)
    commentsdata = await db.execute(stmt)
    comments = commentsdata.scalars().all()
    result = []
    for comment in comments:
        stmt2 = select(User).where(User.user_id == comment.user_id)
        userdata = await db.execute(stmt2)
        user = userdata.scalar_one_or_none()
        base = os.getenv("PHP_SERVER_URL")
        avatar_url = urljoin(base.rstrip('/') + '/', f"static/avatars/{user.avatar_url}")
        result.append(CommentOut(
            username= user.username,
            user_avatar = avatar_url,
            content= comment.content,
            created_at= comment.created_at,
            comment_id= comment.comment_id
        ))
    return result
async def create_comment(db: AsyncSession, user_id: int, comment: CommentBase):
    stmt = select(User.user_id).where(User.username == comment.parent_username)
    parentdata = await db.execute(stmt)
    parent_id = parentdata.scalar_one_or_none()
    if parent_id:
        stmt = select(Comment).filter(Comment.comment_id == parent_id)
        parentdata = await db.execute(stmt)
        parent = parentdata.scalar_one_or_none()
        if not parent:
            raise HTTPException(status_code=404, detail="Parent comment not found")
    db_comment = CommentCreate(
        movie_id=comment.movie_id,
        user_id=user_id,
        content=comment.content,
        parent_id=parent_id,
        created_at= datetime.now()
    )
    db.add(db_comment)
    await db.commit()
    await db.refresh(db_comment)
    return {"status": "added"}