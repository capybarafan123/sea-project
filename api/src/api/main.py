from contextlib import asynccontextmanager

from fastapi import Depends, FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from . import models, schemas
from .database import Base, engine, get_db

@asynccontextmanager
async def lifespan(_app: FastAPI):
    # Create any missing tables when the app starts
    Base.metadata.create_all(bind=engine)
    yield

app = FastAPI(title="Agile Board API", lifespan=lifespan)

# Allow the Vite dev server to call the API from the browser
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/boards/{board_id}", response_model=schemas.BoardRead)
def read_board(board_id: int, db: Session = Depends(get_db)):
    board = db.get(models.Board, board_id)
    if board is None:
        raise HTTPException(status_code=404, detail="Board not found")
    return board
