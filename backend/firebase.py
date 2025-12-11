import os
from dotenv import load_dotenv
from firebase_admin import credentials, initialize_app, firestore, storage

# load .env from this file’s directory
basedir = os.path.dirname(__file__)
load_dotenv(os.path.join(basedir, ".env"))

# initialize Firebase app
cred = credentials.Certificate(os.getenv("FIREBASE_CRED_PATH"))
initialize_app(cred, {
    "storageBucket": os.getenv("FIREBASE_BUCKET")
})

# exports
db     = firestore.client()
bucket = storage.bucket()