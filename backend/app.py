import os
from datetime import datetime, timedelta

from flask import Flask, request, jsonify, abort
from flask_cors import CORS

# ─── Import the decorator from auth.py, not defined inline ─────────────────────

from routes.uploads import uploads_bp
from routes.posts   import posts_bp
from routes.rss import rss_bp

app = Flask(__name__)
app.config["MAX_CONTENT_LENGTH"] = 100 * 1024 * 1024  # 100 MB

# ──────────────────────────────────────────────────────────────────────────────
# CORS: allow all origins on /api/* paths
CORS(app, resources={r"/api/*": {"origins": "*"}}, supports_credentials=True)


# ──────────────────────────────────────────────────────────────────────────────
# REGISTER BLUEPRINTS
# ──────────────────────────────────────────────────────────────────────────────

app.register_blueprint(uploads_bp)
app.register_blueprint(posts_bp)
app.register_blueprint(rss_bp)

if __name__ == "__main__":
    app.run(port=5050, debug=True)
