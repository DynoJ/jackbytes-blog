# backend/routes/posts.py

from flask import Blueprint, jsonify, request, abort
from datetime import datetime
from firebase import db
from firebase_admin import firestore

# IMPORT token_required FROM auth.py (not app.py) to avoid circular imports
from middleware.auth import authenticate
from utils.tag_generator import generate_tags

posts_bp = Blueprint("posts", __name__, url_prefix="/api/posts")


@posts_bp.get("/recent")
def recent_posts():
    count = int(request.args.get("count", 3))
    docs = (
        db.collection("posts")
          .order_by("publishDate", direction=firestore.Query.DESCENDING)
          .limit(count)
          .stream()
    )
    
    posts = []
    for d in docs:
        post_data = {**d.to_dict(), "id": d.id}
        post_data["tags"] = generate_tags(
            post_data.get("title", ""), 
            post_data.get("content", "")
        )
        posts.append(post_data)
    
    return jsonify(posts)


@posts_bp.get("/category/<slug>")
def posts_by_category(slug):
    docs = (
        db.collection("posts")
          .where("category", "==", slug)
          .order_by("publishDate", direction=firestore.Query.DESCENDING)
          .stream()
    )
    return jsonify([{**d.to_dict(), "id": d.id} for d in docs])


@posts_bp.get("")
def list_posts():
    docs = db.collection("posts").stream()
    posts = [{"id": d.id, **d.to_dict()} for d in docs]
    return jsonify(posts), 200


@posts_bp.get("/count")
def get_post_count():
    try:
        posts_ref = db.collection('posts')
        count = len(list(posts_ref.stream()))
        return jsonify({'count': count}), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500


# ─── Protect this endpoint so only valid JWTs can create posts ─────────────────
@posts_bp.post("")
@authenticate
def create_post():
    data = request.json or {}
    data.setdefault("publishDate", datetime.utcnow().isoformat())
    doc_ref = db.collection("posts").document()
    doc_ref.set(data)
    return jsonify({"id": doc_ref.id, **data}), 201


@posts_bp.get("/<id>")
def get_post(id):
    doc = db.collection("posts").document(id).get()
    if not doc.exists:
        abort(404)
    return jsonify({**doc.to_dict(), "id": doc.id})
