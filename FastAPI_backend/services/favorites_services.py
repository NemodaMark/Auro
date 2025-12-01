from fastapi import UploadFile, File, Form, Depends, Request,HTTPException
from sqlalchemy import select,exists,delete
from sqlalchemy.ext.asyncio import AsyncSession
from models.Favorite import Favorite
from models.Movie import Movie
from schemas.Favorite import FavoriteOut,FavoriteCreate,FavoriteDelete
from datetime import datetime
async def user_all_favorites(request: Request, db:AsyncSession,user_id=int):
    stmt = select(Favorite).where(Favorite.user_id == user_id) 
    favoritedata = await db.execute(stmt)
    favorites = favoritedata.scalars().all()
    result = []
    for favorite in favorites:
        stmt2 = select(Movie).where(Movie.movie_id == favorite.movie_id)
        moviedata = await db.execute(stmt2)
        movie = moviedata.scalar_one_or_none()
        poster_url = str(request.url_for("static", path=f"posters/{movie.poster_url}"))
        result.append(FavoriteOut(
            poster_url = poster_url
        ))
    return result
async def add_favorites(favoriteCreate: FavoriteCreate, db:AsyncSession):
    # Ellenőrzés
    stmt = select(exists().where(
        Favorite.user_id == favoriteCreate.user_id, Favorite.movie_id == favoriteCreate.movie_id
    ))
    result = await db.execute(stmt)
    already_exists = result.scalar()

    if already_exists:
        return {"status": "already_in_favorites"}

    # Ha nem létezik → hozzáadjuk
    favorite = Favorite(user_id=favoriteCreate.user_id, movie_id=favoriteCreate.movie_id, added_at=datetime.now())
    db.add(favorite)
    await db.commit()
    return {"status": "added"}
async def delete_favorites(favoriteDelete:FavoriteDelete,db:AsyncSession):
    stmt = delete(Favorite).where(
        Favorite.user_id == favoriteDelete.user_id,
        Favorite.movie_id == favoriteDelete.movie_id
    )
    await db.execute(stmt)
    await db.commit()
    return {"status": "removed"}