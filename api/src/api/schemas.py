from pydantic import BaseModel, ConfigDict

from .models import Priority


class TicketRead(BaseModel):
    # from_attributes lets Pydantic read values straight off ORM objects
    model_config = ConfigDict(from_attributes=True)

    id: int
    key: str
    title: str
    description: str | None
    priority: Priority
    assignee: str | None
    column_id: int
    position: int


class ColumnRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    title: str
    position: int
    tickets: list[TicketRead]


class BoardRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    name: str
    columns: list[ColumnRead]