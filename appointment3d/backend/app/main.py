from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from datetime import datetime
import secrets
from .database import db
from .models import User, Provider, AppointmentCreate, Appointment, Review, Status

app = FastAPI(title="AppointX 3D API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

CATEGORIES = ["Doctor", "Hair Salon", "Company", "Dentist", "Spa", "Fitness", "Legal", "Banking"]

@app.get("/")
async def root():
    return {"message": "AppointX 3D API is running"}

@app.post("/auth/register")
async def register(user: User):
    existing = await db.users.find_one({"email": user.email})
    if existing:
        raise HTTPException(status_code=409, detail="User already exists")
    await db.users.insert_one(user.model_dump())
    return {"message": "registered", "profile": {"name": user.name, "email": user.email, "dob": user.dob, "mobile": user.mobile, "photo": user.photo}}

@app.post("/auth/login")
async def login(payload: dict):
    email = payload.get("email")
    password = payload.get("password")
    user = await db.users.find_one({"email": email, "password": password}, {"_id": 0, "password": 0})
    if not user:
        raise HTTPException(status_code=401, detail="Invalid login")
    return {"message": "login successful", "user": user}

@app.get("/categories")
async def categories():
    return {"categories": CATEGORIES}

@app.get("/providers")
async def get_providers(category: str | None = None, search: str | None = None):
    query = {}
    if category and category != "All":
        query["category"] = category
    if search:
        query["$or"] = [
            {"name": {"$regex": search, "$options": "i"}},
            {"category": {"$regex": search, "$options": "i"}},
            {"city": {"$regex": search, "$options": "i"}},
        ]
    docs = await db.providers.find(query, {"_id": 0}).to_list(200)
    return docs

@app.post("/providers")
async def add_provider(provider: Provider):
    await db.providers.insert_one(provider.model_dump())
    return {"message": "provider added"}

@app.post("/appointments")
async def create_appointment(payload: AppointmentCreate):
    now = datetime.now()
    token = f"TOK-{now.strftime('%Y%m%d')}-{secrets.token_hex(3).upper()}"
    appointment = Appointment(
        token=token,
        name=payload.name,
        mobile=payload.mobile,
        email=payload.email,
        category=payload.category,
        provider=payload.provider,
        date=now.strftime("%d %B %Y"),
        time=now.strftime("%I:%M %p"),
        month=now.strftime("%B"),
        status="pending" if payload.instant else "created",
        instant=payload.instant,
    )
    await db.appointments.insert_one(appointment.model_dump())
    return {"message": "appointment created", "appointment": appointment}

@app.get("/appointments")
async def get_appointments(email: str | None = None, category: str | None = None, status: Status | None = None):
    query = {}
    if email:
        query["email"] = email
    if category:
        query["category"] = category
    if status:
        query["status"] = status
    docs = await db.appointments.find(query, {"_id": 0}).sort("created_at", -1).to_list(500)
    return docs

@app.patch("/appointments/{token}/status")
async def update_status(token: str, payload: dict):
    status = payload.get("status")
    if status not in ["created", "pending", "done"]:
        raise HTTPException(status_code=400, detail="Invalid status")
    result = await db.appointments.update_one({"token": token}, {"$set": {"status": status}})
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Appointment not found")
    return {"message": "status updated", "token": token, "status": status}

@app.post("/reviews")
async def add_review(review: Review):
    await db.reviews.insert_one(review.model_dump())
    await db.providers.update_one({"name": review.provider}, {"$inc": {"reviews": 1}})
    return {"message": "review added", "review": review}

@app.get("/reviews")
async def reviews():
    docs = await db.reviews.find({}, {"_id": 0}).sort("created_at", -1).to_list(200)
    return docs
