from sqlalchemy import select,exists,delete,or_,and_
from sqlalchemy.ext.asyncio import AsyncSession
from schemas.Friend import FriendRequest
from models import Friend,User
from datetime import datetime
from fastapi import HTTPException
async def send_friend_request(friendRequest:FriendRequest,user_id:int,db: AsyncSession):
    stmt = select(User.user_id).where(User.username == friendRequest.to_name)
    result = await db.execute(stmt)
    to_user_id = result.scalar_one_or_none()
    stmt = select(Friend).where(
        or_(
            and_(Friend.requester_id == user_id, Friend.addressee_id == to_user_id),
            and_(Friend.requester_id == to_user_id, Friend.addressee_id == user_id)
        )
    )
    result = await db.execute(stmt)
    existing = result.scalar_one_or_none()

    if existing:
        return {"status": "already_requested_or_friends"}

    request = Friend(
        requester_id = user_id,
        addressee_id = to_user_id,
        status = "pending",
        requested_at = datetime.now()
    )
    db.add(request)
    await db.commit()
    return {"status": "request_sent"}
async def accept_friend_request(request_id:int,db:AsyncSession):
    result = await db.execute(select(Friend).where(Friend.requester_id == request_id))
    request = result.scalar_one_or_none()
    if request is None:
        raise HTTPException(status_code=404, detail="Request not found")
    if request.status != "pending":
        raise HTTPException(status_code=400, detail="Request is not pending")
    request.status = "accepted"
    request.accepted_at = datetime.now()
    await db.commit()

    return {"status": "friend_added"}
async def list_friends(user_id: int, db: AsyncSession):
    result = await db.execute(
        select(User).where(
        User.user_id.in_(
            select(Friend.addressee_id).where(Friend.requester_id == user_id, Friend.status == "accepted")
            ) |
        User.user_id.in_(
            select(Friend.requester_id).where(Friend.addressee_id == user_id, Friend.status == "accepted")
            )
        )
    )
    friends = result.scalars().all()

    # Saját magát ne adja vissza:
    friends = [u for u in friends if u.user_id != user_id]

    return friends
async def list_pending(user_id: int, db: AsyncSession):
    result = await db.execute(
        select(Friend).where(
            Friend.addressee_id == user_id,
            Friend.status == "pending"
        )
    )
    return result.scalars().all()