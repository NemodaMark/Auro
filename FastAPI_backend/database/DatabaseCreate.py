from sqlalchemy.orm import sessionmaker
from sqlalchemy.orm import declarative_base, sessionmaker
from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession

# Kapcsolódás az adatbázishoz
engine = create_async_engine("mysql+asyncmy://root:@localhost:3306/cinehub", echo=True)  
async_session_maker = sessionmaker(bind=engine, class_=AsyncSession, expire_on_commit=False)

async def get_db():
    async with async_session_maker() as session:
        yield session
Base = declarative_base()