from fastapi import APIRouter, Depends, HTTPException, Request
from services.comments_services import all_comments,create_comment
from schemas.Comment import CommentOut, CommentCreate,CommentBase
from sqlalchemy.ext.asyncio import AsyncSession
from database.DatabaseCreate import get_db
from auth import verify_php_token

router = APIRouter()

@router.get("/get_comments/{movie_id}",response_model=list[CommentOut])
async def get_comments(request: Request,movie_id: int, db: AsyncSession = Depends(get_db)):
    return await all_comments(db,movie_id)
@router.post("/create_comment",response_model=CommentBase)
async def create_comment(request: Request,comment:CommentBase, db: AsyncSession = Depends(get_db)):
    verify_data = await verify_php_token(request)
    user_id = verify_data["data"]["user_id"]
    return await create_comment(db,user_id,comment)