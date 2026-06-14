
import base64
import datetime
import json
import os
from typing import Any

import psycopg2
import psycopg2.extras

BASE_DIR = "faces"
REGISTERED_DIR = os.path.join(BASE_DIR, "registered")

os.makedirs(BASE_DIR, exist_ok=True)
os.makedirs(REGISTERED_DIR, exist_ok=True)

DB_CONFIG = {
    "host": "localhost",
    "port": 5432,
    "dbname": "faces",
    "user": "admin",
    "password": "admin",
}


def _connect_db():
    conn = psycopg2.connect(**DB_CONFIG)
    return conn


def init_db():
    conn = _connect_db()
    cur = conn.cursor()

    cur.execute(
        """
        CREATE TABLE IF NOT EXISTS registered_users (
            id SERIAL PRIMARY KEY,
            employee_id TEXT UNIQUE NOT NULL,
            full_name TEXT NOT NULL,
            face_image_path TEXT NOT NULL,
            created_at TIMESTAMP NOT NULL
        )
        """
    )

    cur.execute(
        """
        CREATE TABLE IF NOT EXISTS raw_face_events (
            id SERIAL PRIMARY KEY,
            received_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            client_ip TEXT,
            raw_payload JSONB
        )
        """
    )

    cur.execute(
        """
        CREATE TABLE IF NOT EXISTS face_events (
            id SERIAL PRIMARY KEY,
            uid TEXT,
            camera_id TEXT,
            event_time TIMESTAMP,
            image_path TEXT,
            received_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
        """
    )

    conn.commit()
    cur.close()
    conn.close()


def _decode_base64_image(image_base64):
    if not isinstance(image_base64, str) or not image_base64.strip():
        raise ValueError("Image payload is empty")

    normalized = image_base64.strip()

    if "," in normalized and normalized.startswith("data:"):
        normalized = normalized.split(",", 1)[1]

    return base64.b64decode(normalized)


def register_user(employee_id: str, full_name: str, image_payload: str | bytes):

    safe_employee_id = "".join(
        ch if ch.isalnum() or ch in ("_", "-") else "_"
        for ch in employee_id.strip()
    )

    person_dir = os.path.join(REGISTERED_DIR, safe_employee_id)
    os.makedirs(person_dir, exist_ok=True)

    if isinstance(image_payload, bytes):
        image_data = image_payload
    else:
        image_data = _decode_base64_image(image_payload)

    ts = datetime.datetime.now().strftime("%Y%m%d_%H%M%S")
    image_path = os.path.join(person_dir, f"{ts}.jpg")

    with open(image_path, "wb") as f:
        f.write(image_data)

    created_at = datetime.datetime.now()

    conn = _connect_db()
    cur = conn.cursor()

    cur.execute(
        """
        INSERT INTO registered_users (employee_id, full_name, face_image_path, created_at)
        VALUES (%s,%s,%s,%s)
        RETURNING id
        """,
        (employee_id, full_name, image_path, created_at),
    )

    user_id = cur.fetchone()[0]

    conn.commit()
    cur.close()
    conn.close()

    return {
        "id": user_id,
        "employee_id": employee_id,
        "full_name": full_name,
        "face_image_path": image_path,
        "created_at": created_at.isoformat(),
    }


def save_face_event(uid, image_payload):

    folder = os.path.join(BASE_DIR, str(uid))
    os.makedirs(folder, exist_ok=True)

    if isinstance(image_payload, bytes):
        image_data = image_payload
    else:
        image_data = _decode_base64_image(image_payload)

    timestamp = datetime.datetime.now().strftime("%Y%m%d_%H%M%S")

    path = os.path.join(folder, f"{timestamp}.jpg")

    with open(path, "wb") as f:
        f.write(image_data)

    return path


def insert_raw_event(client_ip, payload):

    conn = _connect_db()
    cur = conn.cursor()

    cur.execute(
        """
        INSERT INTO raw_face_events (client_ip, raw_payload)
        VALUES (%s,%s)
        """,
        (client_ip, json.dumps(payload)),
    )

    conn.commit()
    cur.close()
    conn.close()


def insert_face_event(uid, camera_id, event_time, image_path):

    conn = _connect_db()
    cur = conn.cursor()

    cur.execute(
        """
        INSERT INTO face_events (uid, camera_id, event_time, image_path)
        VALUES (%s,%s,%s,%s)
        """,
        (uid, camera_id, event_time, image_path),
    )

    conn.commit()
    cur.close()
    conn.close()

