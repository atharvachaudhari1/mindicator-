# # backend/main.py
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import JSONResponse
from dotenv import load_dotenv
import traceback
import os

from database import engine, Base
from routes import auth, farmers, batches, regulator, processor, consumer, surplus, ai

try:
    Base.metadata.create_all(bind=engine)
except Exception:
    pass  # Tables may already exist
load_dotenv(dotenv_path=".env", override=True)
app = FastAPI(title="TraceRoots API")

@app.exception_handler(Exception)
def catch_all(request: Request, exc: Exception):
    print("500 Error:", traceback.format_exc())
    return JSONResponse(status_code=500, content={"detail": "Internal server error. Check backend console for details."})

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create directories
os.makedirs("static/uploads", exist_ok=True)
os.makedirs("static/reports", exist_ok=True)
os.makedirs("static/qr", exist_ok=True)
os.makedirs("static/generated_videos", exist_ok=True)
os.makedirs("static/audio", exist_ok=True)

# Backend static (uploads, etc.)
app.mount("/static", StaticFiles(directory="static"), name="static")

# API under /api so the app can be served from same origin (no Network Error)
API_PREFIX = "/api"
app.include_router(auth.router, prefix=API_PREFIX)
app.include_router(farmers.router, prefix=API_PREFIX)
app.include_router(batches.router, prefix=API_PREFIX)
app.include_router(regulator.router, prefix=API_PREFIX)
app.include_router(processor.router, prefix=API_PREFIX)
app.include_router(consumer.router, prefix=API_PREFIX)
app.include_router(surplus.router, prefix=API_PREFIX)
app.include_router(ai.router, prefix=API_PREFIX)

@app.get(API_PREFIX)
def api_status():
    return {"status": "Online", "modules": ["Farmer", "Regulator", "Processor", "Consumer"], "version": "1.0.0"}

# Serve frontend from same server (one origin = no CORS/network issues)
_BACKEND_DIR = os.path.dirname(os.path.abspath(__file__))
WEBAPP_DIR = os.path.abspath(os.path.join(_BACKEND_DIR, "..", "frontend", "dist"))
if os.path.isdir(WEBAPP_DIR) and os.path.isfile(os.path.join(WEBAPP_DIR, "index.html")):
    app.mount("/", StaticFiles(directory=WEBAPP_DIR, html=True), name="webapp")
    print("Frontend served from:", WEBAPP_DIR)
else:
    print("Frontend NOT found at:", WEBAPP_DIR, "- build with: cd frontend && npm run web:export")
    @app.get("/")
    def home():
        return {"status": "Online", "message": "Run: cd frontend && npm run web:export. Then restart backend."}
