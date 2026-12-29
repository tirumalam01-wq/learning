import pytest
from fastapi.testclient import TestClient

from lending.main import app


@pytest.fixture
def client(tmp_path, monkeypatch):
    monkeypatch.setenv("LENDING_DB", str(tmp_path / "test.db"))
    return TestClient(app)


def test_the_list_is_empty_at_the_start(client):
    assert client.get("/api/items").json() == []


def test_an_added_item_appears_in_the_list(client):
    response = client.post("/api/items", json={"name": " Projector "})

    assert response.status_code == 201
    assert client.get("/api/items").json() == [{"id": 1, "name": "Projector"}]


def test_a_blank_name_is_refused(client):
    assert client.post("/api/items", json={"name": "   "}).status_code == 422
    assert client.get("/api/items").json() == []


def test_a_foreign_host_name_is_refused(client):
    response = client.get("/api/items", headers={"Host": "other.example"})

    assert response.status_code == 400
