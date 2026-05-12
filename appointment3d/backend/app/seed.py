import asyncio
from .database import db

categories = ["Doctor", "Hair Salon", "Company", "Dentist", "Spa", "Fitness", "Legal", "Banking"]
base_names = {
    "Doctor": ["Dr. Asha Sharma", "Dr. Rohan Mehta", "Dr. Priya Kulkarni"],
    "Hair Salon": ["Glow Studio", "Royal Cuts", "Urban Looks"],
    "Company": ["NovaTech HR", "Zenith Consulting", "BluePeak Office"],
    "Dentist": ["Smile Care", "Pearl Dental", "Bright Dent"],
    "Spa": ["Aura Wellness", "Lotus Spa", "Calm Cove"],
    "Fitness": ["FitCore Gym", "Pulse Fitness", "Iron House"],
    "Legal": ["Justice Associates", "LexPoint", "Right Counsel"],
    "Banking": ["SecureBank", "Finance Desk", "Capital Hub"],
}

async def seed():
    await db.providers.delete_many({})
    providers = []
    for i in range(120):
        category = categories[i % len(categories)]
        providers.append({
            "name": f"{base_names[category][i % 3]} {i // len(categories) + 1}",
            "category": category,
            "city": ["Pune", "Mumbai", "Amravati", "Nagpur", "Delhi", "Bengaluru"][i % 6],
            "rating": round(4.1 + (i % 9) / 10, 1),
            "reviews": 80 + i * 5,
            "fee": [199, 299, 499, 799, 999][i % 5],
        })
    await db.providers.insert_many(providers)
    print(f"Seeded {len(providers)} providers")

if __name__ == "__main__":
    asyncio.run(seed())
