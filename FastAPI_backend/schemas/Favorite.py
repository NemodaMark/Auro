from pydantic import BaseModel

class FavoriteOut(BaseModel):
    poster_url : str | None = None

class FavoriteCreate(BaseModel):
    user_id : int
    movie_id: int
class FavoriteDelete(BaseModel):
    user_id : int
    movie_id: int

