"""Fill the database with a demo board and lots of generated tickets.

Run with:            uv run python -m app.seed
Wipe and re-seed:    uv run python -m app.seed --reset
"""

import argparse
import random

from .database import Base, SessionLocal, engine
from .models import Board, BoardColumn, Priority, Ticket

COLUMN_TITLES = ["Triage", "Blocked", "Ready for dev", "In progress", "In review", "Closed"]



GENERATED_TICKET_COUNT = 50

# A fixed seed gives the same "random" tickets every run, so filter tests are repeatable
RANDOM_SEED = 42

FIRST_NAMES = [
    "Alice", "Ben", "Chloe", "Daniel", "Emma", "Finn", "Graham", "Harry", "Isla", "Jeffrey",
    "Katie", "Liam", "Mia", "Noah", "Olivia", "Priya", "Sam", "Sophie", "Tom", "Zara",
]

ACTIONS = ["Add", "Fix", "Refactor", "Update", "Remove", "Investigate", "Document", "Test", "Improve"]

SUBJECTS = [
    "login form validation", "password reset email", "ticket search", "board loading spinner",
    "column reordering", "user profile page", "API error responses", "database migrations",
    "dark mode colours", "drag and drop on mobile", "priority labels", "assignee picker",
    "ticket description editor", "session timeout", "CORS settings", "deployment script",
    "error logging", "keyboard shortcuts", "empty column message", "ticket key format",
]

# Weighted so most tickets are Medium/High, like a real backlog
PRIORITY_WEIGHTS = {
    Priority.HIGHEST: 1,
    Priority.HIGH: 3,
    Priority.MEDIUM: 4,
    Priority.LOW: 2,
}

UNASSIGNED_CHANCE = 0.2


def generate_tickets(count: int, rng: random.Random) -> list[tuple[int, str, Priority, str | None]]:
    """Build (column index, title, priority, assignee) tuples in the same shape as DEMO_TICKETS."""
    priorities = list(PRIORITY_WEIGHTS)
    weights = list(PRIORITY_WEIGHTS.values())

    tickets = []
    for _ in range(count):
        title = f"{rng.choice(ACTIONS)} {rng.choice(SUBJECTS)}"
        priority = rng.choices(priorities, weights=weights)[0]
        assignee = None if rng.random() < UNASSIGNED_CHANCE else rng.choice(FIRST_NAMES)
        column_index = rng.randrange(len(COLUMN_TITLES))
        tickets.append((column_index, title, priority, assignee))
    return tickets


def seed(reset: bool = False) -> None:
    if reset:
        Base.metadata.drop_all(bind=engine)
    Base.metadata.create_all(bind=engine)

    with SessionLocal() as db:
        if db.query(Board).first() is not None:
            print("Database already has data; skipping seed. Use --reset to start again.")
            return

        board = Board(name="Agile Board", key_prefix="AG")
        board.columns = [
            BoardColumn(title=title, position=i) for i, title in enumerate(COLUMN_TITLES)
        ]

        rng = random.Random(RANDOM_SEED)
        all_tickets = generate_tickets(GENERATED_TICKET_COUNT, rng)

        for col_index, title, priority, assignee in all_tickets:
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

        board2 = Board(name="Agile Board 2", key_prefix="AB")
        board2.columns = [
            BoardColumn(title=title, position=i) for i, title in enumerate(COLUMN_TITLES)
        ]

        rng = random.Random(RANDOM_SEED)
        all_tickets = generate_tickets(GENERATED_TICKET_COUNT, rng)

        for col_index, title, priority, assignee in all_tickets:
            column = board2.columns[col_index]
            column.tickets.append(
                Ticket(
                    title=title,
                    priority=priority,
                    assignee=assignee,
                    position=len(column.tickets),
                )
            )

        db.add(board2)
        db.commit()
        print(f"Seeded demo board with {len(all_tickets)} tickets.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Seed the database with demo data.")
    parser.add_argument("--reset", action="store_true", help="delete all existing data first")
    seed(reset=parser.parse_args().reset)
