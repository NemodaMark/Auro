from pydantic import BaseModel

class MoviesOut(BaseModel):
    movie_id: int
    title : str
    release_year: int
    director : str
    descreption: str | None = None
    poster_url: str | None = None
    genre: list[str] = []
class MovieOut(BaseModel):
    title: str
    description: str
    genre: list[str] = []
    release_year: int
    poster_url: str | None = None
    director : str | None = None
    descreption: str | None = None