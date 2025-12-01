from fastapi import APIRouter, Depends, HTTPException, Request
from services.favorites_services import user_all_favorites,add_favorites,delete_favorites
from sqlalchemy.ext.asyncio import AsyncSession
from database.DatabaseCreate import get_db
from schemas.Favorite import FavoriteOut,FavoriteCreate,FavoriteDelete
from auth import verify_php_token

router = APIRouter()

@router.get("/list_favorites", response_model=list[FavoriteOut])
async def list_favorites(request: Request, db: AsyncSession = Depends(get_db)):
    verify_data = await verify_php_token(request)
    user_id = verify_data["data"]["user_id"]
    return await user_all_favorites(request,db,user_id=user_id)
@router.post("/add_to_favorites")
async def add_to_favorites(request: Request, favoriteCreate: FavoriteCreate,db: AsyncSession = Depends(get_db)):
    verify_data= await verify_php_token(request)
    user_id = verify_data["data"]["user_id"]
    favoriteCreate.user_id = user_id
    return await add_favorites(favoriteCreate,db)
@router.delete("/delete_from_favorites")
async def delete_from_favorites(request: Request, favoriteDelete: FavoriteDelete,db: AsyncSession = Depends(get_db)):
    verify_data= await verify_php_token(request)
    user_id = verify_data["data"]["user_id"]
    favoriteDelete.user_id = user_id
    return await delete_favorites(favoriteDelete,db)