
import base64
import json
import logging
import os
import re
import socket
from datetime import datetime

from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from pydantic import BaseModel

from database import (
    delete_registered_user,
    get_registered_user,
    init_db,
    list_registered_users,
    register_user,
    insert_raw_event,
    insert_face_event
)

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s | %(levelname)s | %(name)s | %(message)s",
)

logger = logging.getLogger("dev-b-backend")

app = FastAPI(title="Dev B Face Event Receiver")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

FACES_DIR = "faces"
os.makedirs(FACES_DIR, exist_ok=True)


def _get_local_ipv4_addresses():
    addresses = set()
    for info in socket.getaddrinfo(socket.gethostname(), None, family=socket.AF_INET):
        addr = info[4][0]
        if addr and not addr.startswith("127."):
            addresses.add(addr)
    return sorted(addresses)


@app.on_event("startup")
async def startup_log():
    init_db()

    addresses = _get_local_ipv4_addresses()

    logger.info("Dev B backend started")
    logger.info("Local IPv4 addresses: %s", ", ".join(addresses))
    logger.info("POST endpoint: http://<DEV_B_IP>:8003/api/face-event")


class RegisterUserRequest(BaseModel):
    employee_id: str
    full_name: str
    image_base64: str


@app.middleware("http")
async def log_incoming_requests(request: Request, call_next):

    client_ip = request.client.host if request.client else "unknown"

    logger.info(
        "Incoming request | %s %s | client=%s",
        request.method,
        request.url.path,
        client_ip,
    )

    response = await call_next(request)

    logger.info(
        "Response | status=%s | path=%s | client=%s",
        response.status_code,
        request.url.path,
        client_ip,
    )

    return response


def _parse_timestamp(timestamp: str):
    normalized = timestamp.replace("Z", "+00:00")
    return datetime.fromisoformat(normalized)


def _decode_base64_image(image_base64: str):

    raw_value = image_base64.strip()

    if raw_value.startswith("data:") and "," in raw_value:
        raw_value = raw_value.split(",", 1)[1]

    try:
        return base64.b64decode(raw_value, validate=True)
    except Exception:
        raise ValueError("Invalid base64 image data")


def _safe_filename_part(value: str):
    return re.sub(r"[^A-Za-z0-9_.-]", "_", value)


def _value_from_keys(payload: dict, keys):

    for key in keys:
        value = payload.get(key)

        if isinstance(value, str) and value.strip():
            return value.strip()

    return None


@app.get("/")
def home():
    return {
        "status": "Dev B server running",
        "message": "POST face events to /api/face-event",
    }


@app.get("/api/health")
def health():
    return {"status": "ok"}


@app.get("/api/network-info")
def network_info():
    return {
        "status": "ok",
        "server_ips": _get_local_ipv4_addresses(),
        "port": 8003,
        "endpoint": "/api/face-event",
    }


@app.post("/api/face-event")
async def receive_face_event(request: Request):

    try:
        payload = await request.json()
    except Exception:
        raise HTTPException(status_code=400, detail="Request must contain JSON")

    uid = _value_from_keys(payload, ["uid", "user_id", "person_id", "id"])
    timestamp = _value_from_keys(payload, ["timestamp", "event_timestamp", "time"])
    camera_id = _value_from_keys(payload, ["camera_id", "cam_id", "camera"])
    image_b64 = _value_from_keys(payload, ["image", "image_base64", "frame", "face_image"])

    if not uid or not timestamp or not camera_id or not image_b64:
        raise HTTPException(
            status_code=400,
            detail="Missing required fields: uid, timestamp, camera_id, image",
        )

    logger.info("Face event received | uid=%s | camera=%s", uid, camera_id)

    try:
        event_time = _parse_timestamp(timestamp)
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid timestamp")

    try:
        image_bytes = _decode_base64_image(image_b64)
    except Exception as exc:
        raise HTTPException(status_code=400, detail=str(exc))

    safe_uid = _safe_filename_part(uid)
    safe_timestamp = _safe_filename_part(timestamp)

    filename = f"{safe_uid}_{safe_timestamp}.jpg"
    file_path = os.path.join(FACES_DIR, filename)

    try:
        with open(file_path, "wb") as f:
            f.write(image_bytes)
    except OSError:
        raise HTTPException(status_code=500, detail="Failed to save image")

    logger.info("Image saved at %s", file_path)

    client_ip = request.client.host if request.client else "unknown"

    # Save to database
    insert_raw_event(client_ip, payload)
    insert_face_event(uid, camera_id, event_time, file_path)

    logger.info("Face event stored in DB")

    return {"status": "received"}


@app.get("/api/users")
def get_users():

    users = list_registered_users()

    response = []

    for user in users:
        response.append(
            {
                "id": user["id"],
                "employee_id": user["employee_id"],
                "full_name": user["full_name"],
                "created_at": user["created_at"],
                "face_image_url": f"/api/users/{user['id']}/face-image",
            }
        )

    return {"users": response}


@app.post("/api/users/register")
def register_new_user(payload: RegisterUserRequest):

    try:
        user = register_user(
            employee_id=payload.employee_id,
            full_name=payload.full_name,
            image_payload=payload.image_base64,
        )
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc))

    return {
        "status": "registered",
        "user": user,
    }


@app.get("/api/users/{user_id}/face-image")
def get_user_face_image(user_id: int):

    user = get_registered_user(user_id)

    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    image_path = user.get("face_image_path")

    if not os.path.exists(image_path):
        raise HTTPException(status_code=404, detail="Image not found")

    return FileResponse(image_path, media_type="image/jpeg")


@app.delete("/api/users/{user_id}")
def delete_user(user_id: int):

    deleted = delete_registered_user(user_id)

    if not deleted:
        raise HTTPException(status_code=404, detail="User not found")

    return {"status": "deleted"}
