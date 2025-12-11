# backend/middleware/auth.py
from functools import wraps
from flask import request, jsonify
from firebase_admin import auth as admin_auth

def authenticate(f):
    @wraps(f)
    def wrapped(*args, **kwargs):
        header = request.headers.get("Authorization", "")
        if not header.startswith("Bearer "):
            print("🚫 No Bearer token provided.")
            return jsonify({"error": "Missing token"}), 401

        id_token = header.split("Bearer ")[1]
        try:
            decoded = admin_auth.verify_id_token(id_token)
            print("✅ Firebase token verified:", decoded)
        except Exception as e:
            print("❌ Firebase token verification failed:", e)
            return jsonify({"error": "Invalid token"}), 401

        return f(*args, **kwargs)
    return wrapped
