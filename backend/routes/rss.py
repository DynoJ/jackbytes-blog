from flask import Blueprint, Response
from feedgen.feed import FeedGenerator
from firebase import db
from firebase_admin import firestore
from datetime import datetime, timezone

rss_bp = Blueprint('rss', __name__, url_prefix='/api')

@rss_bp.route('/rss')
def rss_feed():
    fg = FeedGenerator()
    fg.title('JackBytes Tech')
    fg.link(href='https://jackbytes.tech', rel='alternate')
    fg.description('Tech blog and tutorials')
    fg.language('en')
    
    docs = (
        db.collection("posts")
          .order_by("publishDate", direction=firestore.Query.DESCENDING)
          .limit(20)
          .stream()
    )
    
    for doc in docs:
        post = doc.to_dict()
        fe = fg.add_entry()
        fe.title(post.get('title', 'Untitled'))
        fe.link(href=f"https://jackbytes.tech/posts/{doc.id}")
        fe.description(post.get('excerpt', post.get('content', '')[:200]))
        
        pub_date = post.get('publishDate')
        if pub_date:
            if isinstance(pub_date, str):
                pub_date = datetime.fromisoformat(pub_date.replace('Z', '+00:00'))
            # Ensure timezone aware
            if pub_date.tzinfo is None:
                pub_date = pub_date.replace(tzinfo=timezone.utc)
            fe.pubDate(pub_date)
    
    return Response(fg.rss_str(), mimetype='application/rss+xml')
