import os
from sqlmodel import create_engine, Session
from dotenv import load_dotenv

dotenv_path = os.path.join(os.path.dirname(__file__), '.env')
load_dotenv(dotenv_path=dotenv_path)

# Default to a local SQLite database if DATABASE_URL is not set
DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///database.db")

engine_args = {"echo": True}

if DATABASE_URL.startswith("sqlite"):
    # For SQLite, we need to disable same-thread checking for FastAPI
    engine_args["connect_args"] = {"check_same_thread": False}
else:
    # Production-ready settings for databases like PostgreSQL (e.g., Neon)
    engine_args.update({
        "pool_pre_ping": True,    # Neon ke dead SSL connections detect karega
        "pool_recycle": 180,      # Neon idle sleep se pehle recycle
        "pool_size": 5,
        "max_overflow": 5,
    })

engine = create_engine(DATABASE_URL, **engine_args)

def get_session():
    with Session(engine) as session:
        yield session
