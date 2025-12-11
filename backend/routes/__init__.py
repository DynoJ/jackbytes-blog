from .posts import posts_bp
from .misc import misc_bp
from .uploads import uploads_bp
from firebase import db

all_blueprints = [posts_bp, misc_bp, uploads_bp]