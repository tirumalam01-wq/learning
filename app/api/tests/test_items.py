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


def test_renaming_an_item_updates_the_list_and_keeps_its_id(client):
    item_id = client.post("/api/items", json={"name": "Projector"}).json()["id"]

    response = client.patch(f"/api/items/{item_id}", json={"name": " Camera "})

    assert response.status_code == 200
    assert response.json() == {"message": "Item renamed successfully"}
    assert client.get("/api/items").json() == [{"id": item_id, "name": "Camera"}]


@pytest.mark.parametrize("name", ["", "   ", "a" * 81])
def test_rename_rejects_invalid_names(client, name):
    item_id = client.post("/api/items", json={"name": "Projector"}).json()["id"]

    assert client.patch(f"/api/items/{item_id}", json={"name": name}).status_code == 422
    assert client.get("/api/items").json() == [{"id": item_id, "name": "Projector"}]


def test_rename_accepts_an_80_character_name_and_duplicates(client):
    name = "a" * 80
    first_id = client.post("/api/items", json={"name": name}).json()["id"]
    second_id = client.post("/api/items", json={"name": "Projector"}).json()["id"]

    assert client.patch(f"/api/items/{second_id}", json={"name": name}).status_code == 200
    assert client.get("/api/items").json() == [
        {"id": first_id, "name": name},
        {"id": second_id, "name": name},
    ]


def test_rename_returns_404_for_a_missing_item(client):
    response = client.patch("/api/items/123", json={"name": "Camera"})

    assert response.status_code == 404
    assert client.get("/api/items").json() == []
