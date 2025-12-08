import token
from fastapi import WebSocket, WebSocketDisconnect, Depends, Request
from sqlalchemy.ext.asyncio import AsyncSession
from database.DatabaseCreate import get_db
from sqlalchemy import select
from typing import Dict
from models import Message, User
from datetime import datetime
from schemas.Message import MessageCreate


async def messages(user_id:int,websocket: WebSocket,active_connections:Dict[int, WebSocket], db: AsyncSession = Depends(get_db)):
    await websocket.accept()
    active_connections[user_id] = websocket
    try:
        while True:
            data = await websocket.receive_json()
            action = data.get("action", "send")

            # ---- Új üzenet küldése ----
            if action == "send":
                receiver_id = data["receiver_id"]
                content = data["content"]

                message = Message(
                    sender_id=user_id,
                    receiver_id=receiver_id,
                    content=content,
                    created_at=datetime.utcnow()
                )
                db.add(message)
                await db.commit()

                # küldés a címzettnek, ha online
                if receiver_id in active_connections:
                    await active_connections[receiver_id].send_json({
                        "type": "message",
                        "sender_id": user_id,
                        "content": content,
                        "created_at": message.created_at.isoformat()
                    })

            # ---- Üzenet olvasás jelzése ----
            elif action == "read":
                message_ids = data["message_ids"]
                result = await db.execute(
                    select(Message).where(Message.message_id.in_(message_ids))
                )
                messages = result.scalars().all()
                for msg in messages:
                    msg.read_at = datetime.now()
                await db.commit()

                # Értesítés a feladónak
                for msg in messages:
                    if msg.sender_id in active_connections:
                        await active_connections[msg.sender_id].send_json({
                            "type": "read",
                            "message_id": msg.message_id,
                            "read_at": msg.read_at.isoformat()
                        })
    except WebSocketDisconnect:
        del active_connections[user_id]
async def load_messages(user1_id: int, user2_name: int, db: AsyncSession = Depends(get_db)):
    stmt = select(User.user_id).where(User.username == user2_name)
    userdata = await db.execute(stmt)
    user2_id = userdata.scalar_one_or_none()
    result = await db.execute(
        select(Message)
        .where(
            ((Message.sender_id == user1_id) & (Message.receiver_id == user2_id)) |
            ((Message.sender_id == user2_id) & (Message.receiver_id == user1_id))
        )
        .order_by(Message.created_at)
    )
    messages = result.scalars().all()

    unread = [m for m in messages if m.receiver_id == user1_id and m.read_at is None]
    for msg in unread:
        msg.read_at = datetime.now()

    if unread:
        await db.commit()

    return messages
async def send_message(message_data: MessageCreate, db: AsyncSession = Depends(get_db)):
    stmt = select(User.user_id).where(User.username == message_data.receiver_name)
    userdata = await db.execute(stmt)
    receiver_id = userdata.scalar_one_or_none()
    message = Message(
        sender_id = message_data.sender_id,
        receiver_id = receiver_id,
        content = message_data.content,
        created_at = datetime.now(),
        read_at = datetime.now()
    )
    db.add(message)
    await db.commit()
    return {"status": "sent", "message_id": message.message_id}