"""The HTTP API of the lending desk."""

import sqlite3
from typing import Annotated

from fastapi import Depends, FastAPI
from fastapi.middleware.trustedhost import TrustedHostMiddleware
from pydantic import BaseModel, StringConstraints

from lending.db import get_db

app = FastAPI(title="Lending desk")
# Another website could otherwise point its own name at this computer and call the API.
app.add_middleware(
    TrustedHostMiddleware, allowed_hosts=["127.0.0.1", "localhost", "testserver"]
)

Database = Annotated[sqlite3.Connection, Depends(get_db)]
ItemName = Annotated[
    str, StringConstraints(strip_whitespace=True, min_length=1, max_length=80)
]


class NewItem(BaseModel):
    name: ItemName


class Item(BaseModel):
    id: int
    name: str


@app.get("/api/items")
def list_items(db: Database) -> list[Item]:
    rows = db.execute("SELECT id, name FROM items ORDER BY name, id").fetchall()
    return [Item(**dict(row)) for row in rows]


@app.post("/api/items", status_code=201)
def add_item(new_item: NewItem, db: Database) -> Item:
    cursor = db.execute("INSERT INTO items (name) VALUES (?)", (new_item.name,))
    db.commit()
    assert cursor.lastrowid is not None
    return Item(id=cursor.lastrowid, name=new_item.name)
