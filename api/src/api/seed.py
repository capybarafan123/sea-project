from .database import Base, SessionLocal, engine
from .models import Board, BoardColumn, Priority, Ticket

COLUMN_TITLES = ["Triage", "Blocked", "Ready for dev", "In progress", "In review", "Closed"]

DEMO_TICKETS = [
    # (column index, title, priority, assignee)
    (0, "Board fails to load when a column has no tickets", Priority.HIGH, None),
    (0, "Add due dates to tickets", Priority.LOW, None),
    (1, "Deploy API to Render", Priority.HIGH, "Priya Shah"),
    (2, "Drag tickets between columns", Priority.HIGHEST, None),
    (2, "Create ticket dialog with validation", Priority.HIGH, "Tom Okafor"),
    (3, "Tickets table and SQLAlchemy model", Priority.HIGHEST, "Priya Shah"),
    (4, "Log API errors to file", Priority.MEDIUM, "Priya Shah"),
    (5, "Set up FastAPI project structure", Priority.MEDIUM, "Tom Okafor"),
]


def seed() -> None:
    Base.metadata.create_all(bind=engine)
    with SessionLocal() as db:
        if db.query(Board).first() is not None:
            print("Database already has data; skipping seed.")
            return

        board = Board(name="Agile Board", key_prefix="AG")
        board.columns = [
            BoardColumn(title=title, position=i) for i, title in enumerate(COLUMN_TITLES)
        ]

        for col_index, title, priority, assignee in DEMO_TICKETS:
            column = board.columns[col_index]
            column.tickets.append(
                Ticket(
                    title=title,
                    priority=priority,
                    assignee=assignee,
                    position=len(column.tickets),
                )
            )

        db.add(board)
        db.commit()
        print("Seeded demo board.")


if __name__ == "__main__":
    seed()