import json

from fastapi.testclient import TestClient

import main
from main import app

client = TestClient(app)

VALID = {
    "name": "Jane Recruiter",
    "email": "jane@cr4fts.com",
    "subject": "Internship",
    "message": "Hello, we liked your portfolio and want to talk.",
}

def test_health():
    assert client.get("/health").json() == {"status": "ok"}

def test_valid_message_accepted(tmp_path, monkeypatch):
    store = tmp_path / "messages.jsonl"
    monkeypatch.setattr(main, "STORE", store)
    res = client.post("/contact", json=VALID)
    assert res.status_code == 201
    saved = json.loads(store.read_text().strip())
    assert saved["email"] == "jane@cr4fts.com"
    assert "received_at" in saved

def test_invalid_email_rejected():
    res = client.post("/contact", json={**VALID, "email": "not-an-email"})
    assert res.status_code == 422

def test_short_message_rejected():
    res = client.post("/contact", json={**VALID, "message": "hi"})
    assert res.status_code == 422

def test_missing_name_rejected():
    payload = {k: v for k, v in VALID.items() if k != "name"}
    assert client.post("/contact", json=payload).status_code == 422

def test_honeypot_bot_not_saved(tmp_path, monkeypatch):
    store = tmp_path / "messages.jsonl"
    monkeypatch.setattr(main, "STORE", store)
    res = client.post("/contact", json={**VALID, "website": "http://spam.example"})
    assert res.status_code == 201
    assert not store.exists()