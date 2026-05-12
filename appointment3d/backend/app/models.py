from pydantic import BaseModel, EmailStr, Field
from typing import Literal, Optional
from datetime import datetime

Status = Literal["created", "pending", "done"]

class User(BaseModel):
    name: str
    email: EmailStr
    password: str
    dob: Optional[str] = None
    mobile: str
    photo: Optional[str] = None

class Provider(BaseModel):
    name: str
    category: str
    city: str
    rating: float = 4.5
    reviews: int = 0
    fee: int = 299

class AppointmentCreate(BaseModel):
    name: str
    mobile: str
    email: EmailStr
    category: str
    provider: str
    instant: bool = False

class Appointment(BaseModel):
    token: str
    name: str
    mobile: str
    email: EmailStr
    category: str
    provider: str
    date: str
    time: str
    month: str
    status: Status = "created"
    instant: bool = False
    created_at: datetime = Field(default_factory=datetime.utcnow)

class Review(BaseModel):
    name: str
    provider: str
    rating: int
    text: str
    created_at: datetime = Field(default_factory=datetime.utcnow)
