"""Opens the SQLite database and creates its tables."""

import os
import sqlite3
from collections.abc import Iterator
from pathlib import Path

DEFAULT_PATH = Path(__file__).resolve().parent.parent / "lending.db"

SCHEMA = """
CREATE TABLE IF NOT EXISTS items (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL
);
"""


def get_db() -> Iterator[sqlite3.Connection]:
    """Give one request its own connection, and close it afterwards."""
    path = os.environ.get("LENDING_DB", str(DEFAULT_PATH))
    # FastAPI may open and use the connection in different threads.
    connection = sqlite3.connect(path, check_same_thread=False)
    connection.row_factory = sqlite3.Row
    connection.execute("PRAGMA foreign_keys = ON")
    connection.executescript(SCHEMA)
    try:
        yield connection
    finally:
        connection.close()
