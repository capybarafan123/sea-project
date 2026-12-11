from typing import Annotated

from pydantic import BaseModel, ConfigDict, StringConstraints, field_validator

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

TicketTitle = Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=200)]
Assignee = Annotated[str, StringConstraints(strip_whitespace=True, max_length=100)]

class TicketUpdate(BaseModel):
    """Body of PATCH /tickets/{id}. Only the fields that are sent get changed."""

    title: TicketTitle | None = None
    description: str | None = None
    priority: Priority | None = None
    assignee: Assignee | None = None
    column_id: int | None = None

    @field_validator("title", "priority", "column_id")
    @classmethod
    def reject_explicit_null(cls, value):
        # These may be left out, but a ticket must always have them,
        # so sending null for them is an error.
        if value is None:
            raise ValueError("cannot be null")
        return value

class BoardUpdate(BaseModel):
    """Body of PATCH /boards/{id}. Only the fields that are sent get changed."""

    name: Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=100)] | None = None

    @field_validator("name")
    @classmethod
    def reject_explicit_null(cls, value):
        # This may be left out, but a board must always have a name,
        # so sending null for it is an error.
        if value is None:
            raise ValueError("cannot be null")
        return value