from fastapi import UploadFile, File, Form, Depends, Request,HTTPException
from models.Movie import Movie
from schemas.Movie import MovieOut,MoviesOut
from sqlalchemy import select, exists,or_,func
from sqlalchemy.ext.asyncio import AsyncSession
from datetime import datetime
import shutil
import os
async def get_all_movies(request: Request, db: AsyncSession,title:str,genre:list[str]):
    stmt = select(Movie)
    conditions = []
    if title:
        conditions.append(func.lower(Movie.title).like(f"%{title.lower()}%"))
    if genre:
        conditions.extend([Movie.genre.ilike(f"%{g}%") for g in genre])
    if conditions:
        stmt = stmt.where(or_(*conditions))
    else:
        stmt = stmt
    data = await db.execute(stmt)
    movies = data.scalars().all()
    result = []
    for movie in movies:
        poster_url = str(request.url_for("static", path=f"posters/{movie.poster_url}"))
        result.append(MoviesOut(
            movie_id= movie.movie_id,
            title= movie.title,
            release_year= movie.release_year,
            director= movie.director,
            poster_url = poster_url,
            descreption= movie.description,
            genre= movie.genre.split(",") if movie.genre else []
        ))
    return result
async def add_movie(
    db: AsyncSession,
    title: str = Form(...),
    director: str = Form(...),
    description: str = Form(...),
    genre: str = Form(...),
    release_year: int = Form(...),
    picture: UploadFile = File(...),
    ):
    if await user_exists(db, title):
        raise HTTPException(status_code=400, detail="Film már létezik")
    # Mentés a statikus mappába
    static_dir = "static/posters"
    os.makedirs(static_dir, exist_ok=True)  # ha nincs, létrehozza
    file_path = os.path.join(static_dir, picture.filename)
    
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(picture.file, buffer)

    # URL építése
    poster_url = f"/static/posters/{picture.filename}"  # frontend vagy API hívásokhoz

    movie = Movie(
        title=title,
        director=director,
        description=description,
        genre=genre,
        release_year=release_year,
        poster_url=picture.filename,
        created_by = 1,
        created_at = datetime.now()
    )
    db.add(movie)
    await db.commit()
    await db.refresh(movie)
    return {
        "message": "Movie added successfully!",
        "movie_id": movie.movie_id,
        "poster_url": poster_url
    }
async def user_exists(session: AsyncSession, title: str) -> bool:
    stmt = select(exists().where(Movie.title == title))
    results = await session.scalar(stmt)
    return results
async def get_movie(request: Request,db: AsyncSession,movie_id: int):
    stmt = select(Movie).where(Movie.movie_id == movie_id)
    data = await db.execute(stmt)
    movie = data.scalar_one_or_none()
    if not movie:
        raise HTTPException(status_code=404, detail="film nem található")
    poster_url = str(request.url_for("static", path=f"posters/{movie.poster_url}"))
    result = []
    result.append(MovieOut
    (
        title = movie.title,
        description = movie.description,
        genre= movie.genre.split(",") if movie.genre else [],
        release_year = movie.release_year,
        poster_url = poster_url,
        director = movie.director,
        descreption= movie.description,
    ))
    return result