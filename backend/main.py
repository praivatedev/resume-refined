"""Contact API for the portfolio. Validates messages and stores them.
"""
import json
import os
from datetime import datetime, timezone
from pathlib import Path

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr, Field

app = FastAPI(title="Portfolio Contact API")

# Only your portfolio may call this API from a browser.
ALLOWED_ORIGINS = os.getenv(
    "ALLOWED_ORIGINS",
    "http://localhost:5174,https://resume-refined.onrender.com",
).split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_origin_regex=r"http://(localhost|127\.0\.0\.1):\d+",
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)

STORE = Path(os.getenv("MESSAGE_STORE", "messages.jsonl"))

class ContactMessage(BaseModel):
    name: str = Field(min_length=2, max_length=100)
    email: EmailStr
    subject: str = Field(default="", max_length=150)
    message: str = Field(min_length=10, max_length=5000)
    # Honeypot: real users never fill this hidden field, bots do.
    website: str = ""

@app.get("/health")
def health():
    return {"status": "ok"}

@app.post("/contact", status_code=201)
def contact(payload: ContactMessage):
    if payload.website:
        # Pretend success so the bot does not learn it was caught.
        return {"ok": True, "message": "Message received"}

    record = {
        **payload.model_dump(exclude={"website"}),
        "received_at": datetime.now(timezone.utc).isoformat(),
    }
    try:
        with STORE.open("a", encoding="utf-8") as f:
            f.write(json.dumps(record) + "\n")
    except OSError:
        raise HTTPException(status_code=500, detail="Could not save message")

    return {"ok": True, "message": "Message received"}