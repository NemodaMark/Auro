from fastapi import APIRouter, Depends, Request, UploadFile, File, Form, Query
from typing import Optional
from services.movies_services import get_all_movies,add_movie,get_movie
from schemas.Movie import MovieOut,MoviesOut
from sqlalchemy.ext.asyncio import AsyncSession
from database.DatabaseCreate import get_db

router = APIRouter()

#PHP_AUTH_API = "http://localhost:8000/api/auth/validate.php"


# async def verify_token(request: Request):
#     auth_header = request.headers.get("Authorization")
#     if not auth_header:
#         raise HTTPException(status_code=401, detail="Hiányzó token")
#     token = auth_header.replace("Bearer ", "")
#     resp = requests.post(PHP_AUTH_API, json={"token": token})
#     if resp.status_code != 200:
#         raise HTTPException(status_code=401, detail="Érvénytelen token")

#dependencies=[Depends(verify_token)]
@router.get("/list_movies", response_model=list[MoviesOut])
async def list_movies(request: Request, title: Optional[str] = Query(None, description="Filter by movie title"), genre: Optional[list[str]] = Query(None, description="Filter by movie genre"), db: AsyncSession = Depends(get_db)):
    return await get_all_movies(request, db, title, genre)
@router.post("/create_movie")
async def create_movie( 
    title: str = Form(...),
    description: str = Form(...),
    director: str = Form(...),
    genre: str = Form(...),
    release_year: int = Form(...),
    picture: UploadFile = File(...),
    db: AsyncSession = Depends(get_db)):
    return await add_movie(db,title,director,description,genre,release_year,picture)
@router.get("/one_movie/{movie_id}",response_model=list[MovieOut])
async def one_movie(request: Request, movie_id:int,db:AsyncSession = Depends(get_db)):
    return await get_movie(request,db,movie_id)