from fastapi import APIRouter, Depends, HTTPException, Request, Cookie
from sqlalchemy.ext.asyncio import AsyncSession
from database.DatabaseCreate import get_db
from services.friends_services import send_friend_request,accept_friend_request,list_friends,list_pending
from schemas.Friend import FriendRequest
from auth import verify_php_token

router = APIRouter()

@router.post("/send_request")
async def send_request(request: Request,friendRequest:FriendRequest,db:AsyncSession = Depends(get_db)):
    verify_data = await verify_php_token(request)
    user_id = verify_data["data"]["user_id"]
    return await send_friend_request(friendRequest,db,user_id=user_id)
@router.patch("/accept_request/{request_id}")
async def accept_request(request: Request,request_id:int, db: AsyncSession = Depends(get_db)):
    await verify_php_token(request)
    return await accept_friend_request(request_id, db)
@router.get("/get_friends")
async def get_friends(request: Request,db:AsyncSession = Depends(get_db)):
    verify_data = await verify_php_token(request)
    user_id = verify_data["data"]["user_id"]
    return await list_friends(user_id=user_id,db=db)
@router.get("/get_pending")
async def get_pending(request: Request,db:AsyncSession = Depends(get_db)):
    verify_data = await verify_php_token(request)
    user_id = verify_data["data"]["user_id"]
    return await list_pending(user_id,db)