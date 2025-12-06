from pydantic import BaseModel

class FavoriteOut(BaseModel):
    poster_url : str | None = None

class FavoriteBase(BaseModel):
    user_id : int
    movie_id: int
class FavoriteCreate(FavoriteBase):
    pass
class FavoriteDelete(FavoriteBase):
    pass

