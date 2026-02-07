# backend/main.py
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes import tasks
import auth # Import the auth router
from db import engine
from models import SQLModel

SQLModel.metadata.create_all(engine)

app = FastAPI()

origins = [
    "http://localhost:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(tasks.router)
app.include_router(auth.router) # Include the auth router

@app.get("/")
def read_root():
    return {"message": "Welcome to the Noushad Todo App "}
