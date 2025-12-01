from pydantic import BaseModel

class FriendRequest(BaseModel):
    to_name:str