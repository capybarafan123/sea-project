from time import sleep
import logging
from contextlib import asynccontextmanager

from fastapi import Depends, FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from . import models, schemas
from .database import Base, engine, get_db

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("agile.api")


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
    sleep(1) 
    board = db.get(models.Board, board_id)
    if board is None:
        raise HTTPException(status_code=404, detail="Board not found")
    return board

@app.delete("/tickets/{ticket_id}", status_code=204)
def delete_ticket(ticket_id: int, db: Session = Depends(get_db)):
    sleep(1)  
    ticket = db.get(models.Ticket, ticket_id)
    if ticket is None:
        raise HTTPException(status_code=404, detail="Ticket not found")
    db.delete(ticket)
    db.commit()


@app.get("/boards", response_model=list[schemas.BoardRead])
def read_boards(db: Session = Depends(get_db)):
    sleep(1)  
    return db.query(models.Board).all()

@app.patch("/tickets/{ticket_id}", response_model=schemas.TicketRead)
def update_ticket(
    ticket_id: int, changes: schemas.TicketUpdate, db: Session = Depends(get_db)
):
    sleep(1)  
    ticket = db.get(models.Ticket, ticket_id)
    if ticket is None:
        raise HTTPException(status_code=404, detail="Ticket not found")

    data = changes.model_dump(exclude_unset=True)
    new_column_id = data.pop("column_id", None)

    if new_column_id is not None and new_column_id != ticket.column_id:
        new_column = db.get(models.BoardColumn, new_column_id)
        if new_column is None or new_column.board_id != ticket.column.board_id:
            raise HTTPException(
                status_code=422, detail="That column does not exist on this ticket's board"
            )
        ticket.position = len(new_column.tickets)  # add to the bottom of the new column
        ticket.column = new_column

    for field, value in data.items():
        setattr(ticket, field, value)

    db.commit()
    db.refresh(ticket)
    logger.info("Updated ticket %s (fields: %s)", ticket.key, ", ".join(changes.model_fields_set))
    return ticket

@app.patch("/boards/{board_id}", response_model=schemas.BoardRead)
def update_board(board_id: int, changes: schemas.BoardUpdate, db: Session = Depends(get_db)):
    sleep(1)  
    board = db.get(models.Board, board_id)
    if board is None:
        raise HTTPException(status_code=404, detail="Board not found")

    data = changes.model_dump(exclude_unset=True)
    for field, value in data.items():
        setattr(board, field, value)

    db.commit()
    db.refresh(board)
    logger.info("Updated board %s (fields: %s)", board.name, ", ".join(changes.model_fields_set))
    return board
