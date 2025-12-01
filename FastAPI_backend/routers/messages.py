from fastapi import APIRouter, WebSocket, WebSocketDisconnect, Depends,Request
from typing import Dict
from sqlalchemy.ext.asyncio import AsyncSession
from database.DatabaseCreate import get_db
from schemas.Message import MessageCreate
from services.messages_services import messages,load_messages,send_message
from auth import verify_php_token

router = APIRouter()

active_connections: Dict[int, WebSocket] = {}
@router.websocket("/ws/chat")
async def chat(request:Request ,websocket: WebSocket, db: AsyncSession = Depends(get_db)):
    verify_data = await verify_php_token(request)
    user_id = verify_data["data"]["user_id"]
    await messages(websocket,active_connections,user_id,db)
@router.get("/get_messages/{user2_name}")
async def get_messages(request:Request, user2_name: int, db: AsyncSession = Depends(get_db)):
    verify_data = await verify_php_token(request)
    user_id = verify_data["data"]["user_id"]
    return await load_messages(user_id,user2_name,db)
@router.post("/send")
async def message_sender(request:Request ,message_data: MessageCreate, db: AsyncSession = Depends(get_db)):
    verify_data = await verify_php_token(request)
    user_id = verify_data["data"]["user_id"]
    message_data.sender_id = user_id
    return await send_message(message_data,db)