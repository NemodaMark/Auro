from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from routers import movies,comments,favorites,messages,friends


app = FastAPI(title="Film API")

origins = [
    "http://localhost:3000",   # React / Vue / Angular fejlesztői szerver
    "http://localhost:5173",   # Vite
    "http://127.0.0.1:3000",
    "http://127.0.0.1:5173",
    # pl. éles domain:
    # "https://myfrontend.com"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,          # engedélyezett források
    allow_credentials=True,         # ha kell sütis auth
    allow_methods=["*"],            # GET, POST, PUT, DELETE stb.
    allow_headers=["*"],            # összes header engedélyezése
)
app.mount("/static", StaticFiles(directory="static"), name="static")
# Routerek regisztrálása
app.include_router(movies.router, prefix="/movies", tags=["Movies"])
app.include_router(comments.router, prefix="/comments", tags=["Comments"])
app.include_router(favorites.router, prefix="/favorites", tags=["Favorites"])
app.include_router(messages.router, prefix="/messages", tags=["Messages"])
app.include_router(friends.router, prefix="/friends", tags=["Friends"])