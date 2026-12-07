import enum
from datetime import datetime

from sqlalchemy import DateTime, Enum, ForeignKey, String, Text, func
from sqlalchemy.orm import Mapped, mapped_column, relationship

from .database import Base


class Priority(str, enum.Enum):
    HIGHEST = "Highest"
    HIGH = "High"
    MEDIUM = "Medium"
    LOW = "Low"


class Board(Base):
    __tablename__ = "boards"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(100))
    # Short prefix used to build ticket keys, e.g. "AG" -> "AG-12"
    key_prefix: Mapped[str] = mapped_column(String(10), unique=True)

    columns: Mapped[list["BoardColumn"]] = relationship(
        back_populates="board",
        order_by="BoardColumn.position",
        cascade="all, delete-orphan",
    )


# Named BoardColumn rather than Column to avoid confusion with SQLAlchemy's Column.
class BoardColumn(Base):
    __tablename__ = "columns"

    id: Mapped[int] = mapped_column(primary_key=True)
    board_id: Mapped[int] = mapped_column(ForeignKey("boards.id", ondelete="CASCADE"))
    title: Mapped[str] = mapped_column(String(50))
    position: Mapped[int]  # left-to-right order on the board

    board: Mapped[Board] = relationship(back_populates="columns")
    tickets: Mapped[list["Ticket"]] = relationship(
        back_populates="column",
        order_by="Ticket.position",
        cascade="all, delete-orphan",
    )


class Ticket(Base):
    __tablename__ = "tickets"

    id: Mapped[int] = mapped_column(primary_key=True)
    column_id: Mapped[int] = mapped_column(ForeignKey("columns.id", ondelete="CASCADE"))
    title: Mapped[str] = mapped_column(String(200))
    description: Mapped[str | None] = mapped_column(Text)
    priority: Mapped[Priority] = mapped_column(
        Enum(Priority, values_callable=lambda e: [p.value for p in e]),
        default=Priority.MEDIUM,
    )
    assignee: Mapped[str | None] = mapped_column(String(100))
    position: Mapped[int]  # top-to-bottom order within the column
    created_at: Mapped[datetime] = mapped_column(DateTime, server_default=func.now())

    column: Mapped[BoardColumn] = relationship(back_populates="tickets")

    @property
    def key(self) -> str:
        """Human-readable key like "AG-12", built from the board prefix and id."""
        return f"{self.column.board.key_prefix}-{self.id}"