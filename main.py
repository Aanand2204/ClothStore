from fastapi import FastAPI
from fastapi.responses import RedirectResponse
from backend.config import setup_cors
from backend.routes import auth, products, orders, cart, chatbot
import os
import webbrowser
import uvicorn
import subprocess
import time

# Initialize FastAPI app
app = FastAPI()

# Environment detection
PRODUCTION = os.getenv("PRODUCTION", "false").lower() == "true"

# Create uploads folder for product images
UPLOAD_FOLDER = "uploads"
if not os.path.exists(UPLOAD_FOLDER):
    os.makedirs(UPLOAD_FOLDER)

# Setup CORS for frontend connection
setup_cors(app)

# Include API route modules
app.include_router(auth.router)
app.include_router(products.router)
app.include_router(orders.router)
app.include_router(cart.router)
app.include_router(chatbot.router)

# Serve uploaded files statically
from fastapi.staticfiles import StaticFiles
app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")

# Serve Frontend dist statically in production
if PRODUCTION:
    if os.path.exists("Frontend/dist"):
        app.mount("/", StaticFiles(directory="Frontend/dist", html=True), name="frontend")
    else:
        print("⚠️ Warning: Frontend/dist not found. Did you run 'npm run build'?")

# Root endpoint - redirect to frontend UI (Only active in Dev)
if not PRODUCTION:
    @app.get("/")
    def root():
        return RedirectResponse(url="http://localhost:5173")

if __name__ == "__main__":
    if not PRODUCTION:
        # Start the frontend server (Vite) in the background
        print("🚀 Starting frontend server (Vite)...")
        subprocess.Popen(["npm", "run", "dev"], cwd="Frontend", shell=True)
        
        # Wait a moment for the frontend to initialize before opening browser
        time.sleep(2)
        
        # Open browser to the UI
        print("🌍 Opening browser to http://localhost:5173...")
        webbrowser.open("http://localhost:5173")
    
    # Start the backend server
    print(f"⚙️ Starting {'PRODUCTION' if PRODUCTION else 'DEVELOPMENT'} backend server (FastAPI)...")
    uvicorn.run(app, host="0.0.0.0", port=8080)
