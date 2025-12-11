from flask import Blueprint, jsonify
from firebase import db

misc_bp = Blueprint("misc_bp", __name__)

@misc_bp.get("/api/ping")
def ping():
    return jsonify({"msg": "pong"})

@misc_bp.get("/")
def index():
    return "Flask backend running 🎉"