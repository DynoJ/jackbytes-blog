# backend/routes/uploads.py
import uuid
from datetime import timedelta
from flask import Blueprint, request, jsonify, current_app
from firebase_admin import storage   # make sure firebase_admin is initialised elsewhere

uploads_bp = Blueprint("uploads", __name__, url_prefix="/api/uploads")

@uploads_bp.route("/file", methods=["POST"])
def upload_file():
    """Handle ANY file upload → Firebase → public URL + file ext."""
    f = request.files.get("file")
    if not f:
        return jsonify({"error": "No file provided"}), 400

    # derive extension from the original filename
    ext       = (f.filename.rsplit(".", 1)[-1] or "").lower()
    blob_path = f"uploads/{uuid.uuid4().hex}.{ext}"
    blob      = storage.bucket().blob(blob_path)
    blob.chunk_size = 5 * 1024 * 1024   # 5 MB chunks for the Pi

    try:
        f.stream.seek(0)
        blob.upload_from_file(
            f.stream,
            content_type=f.content_type,
            rewind=True
        )

        # Generate a long‐lived signed URL (~10 years)
        url = blob.generate_signed_url(timedelta(days=3650))

        # ⚡️ Return both url and ext so the front-end can choose the right snippet
        return jsonify({"url": url, "ext": ext}), 200

    except Exception as e:
        current_app.logger.exception("Upload failed")
        return jsonify({"error": str(e)}), 500
