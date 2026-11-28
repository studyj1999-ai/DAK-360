"""
DAK 360 — Official Python Backend (FastAPI)
Knowledge Platform, Postal Academy, Tariffs, POSB Schemes & PLI Calculations
"""

from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Optional, List, Dict, Any

app = FastAPI(
    title="DAK 360 Python API",
    description="Backend services for DAK 360 India Post Knowledge Platform",
    version="2.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {
        "app": "DAK 360 Knowledge Platform",
        "service": "Python FastAPI Backend",
        "tagline": "डाक सेवा · जन सेवा",
        "version": "2.0.0",
        "status": "healthy",
    }

@app.get("/health")
def health_check():
    return {"status": "ok", "runtime": "python-fastapi"}

# ─────────────────────────────────────────────────────────────────────────────
# 1. POSTAGE TARIFF CALCULATOR
# ─────────────────────────────────────────────────────────────────────────────

class TariffRequest(BaseModel):
    article_type: str = Field(..., description="speed_post, registered_post, parcel, letter, book_packet")
    weight_grams: float = Field(..., gt=0, description="Weight in grams")
    distance_km: Optional[float] = Field(None, description="Distance in km for Speed Post")
    is_local: bool = Field(False, description="Whether delivery is within local municipality")

class TariffResponse(BaseModel):
    article_type: str
    weight_grams: float
    base_postage: float
    registration_fee: float
    tax_gst: float
    total_payable: float
    conditions: List[str]

@app.post("/api/v1/tariffs/calculate", response_model=TariffResponse)
def calculate_tariff(req: TariffRequest):
    w = req.weight_grams
    art = req.article_type.lower()
    base = 0.0
    reg = 0.0
    gst = 0.0
    conditions = []

    if art == "letter":
        slabs = max(1, int((w + 19.999) // 20))
        base = slabs * 5.0
        conditions.append("Maximum weight limit: 2,000 grams (2 kg).")
        conditions.append("Roll form: Length 10cm - 80cm, Length + 2xDia: 17cm - 100cm.")
        if w > 2000:
            raise HTTPException(status_code=400, detail="Letters cannot exceed 2,000g in weight.")

    elif art == "book_packet":
        if w <= 50:
            base = 4.0
        else:
            extra_slabs = int((w - 50 + 49.999) // 50)
            base = 4.0 + (extra_slabs * 3.0)
        conditions.append("Max weight: 5,000g (5 kg). Must remain unsealed for inspection.")
        if w > 5000:
            raise HTTPException(status_code=400, detail="Book packets cannot exceed 5,000g.")

    elif art == "registered_post":
        slabs = max(1, int((w + 19.999) // 20))
        base = slabs * 5.0
        reg = 17.0
        conditions.append("Statutory Registration fee: ₹17.00.")
        conditions.append("Compulsory registration applies to articles with insured value or customs declaration.")

    elif art == "speed_post":
        dist = req.distance_km or 100
        if req.is_local or dist <= 50:
            if w <= 50: base = 15.0
            elif w <= 200: base = 25.0
            elif w <= 500: base = 30.0
            else:
                extra = int((w - 500 + 499.999) // 500)
                base = 30.0 + (extra * 10.0)
        elif dist <= 200:
            if w <= 50: base = 35.0
            elif w <= 200: base = 35.0
            elif w <= 500: base = 50.0
            else:
                extra = int((w - 500 + 499.999) // 500)
                base = 50.0 + (extra * 15.0)
        elif dist <= 1000:
            if w <= 50: base = 35.0
            elif w <= 200: base = 40.0
            elif w <= 500: base = 60.0
            else:
                extra = int((w - 500 + 499.999) // 500)
                base = 60.0 + (extra * 30.0)
        else:
            if w <= 50: base = 35.0
            elif w <= 200: base = 40.0
            elif w <= 500: base = 70.0
            else:
                extra = int((w - 500 + 499.999) // 500)
                base = 70.0 + (extra * 40.0)

        gst = round(base * 0.18, 2)
        conditions.append("Speed Post carries 18% GST.")
        conditions.append("Max weight limit: 35,000 grams (35 kg).")
        if w > 35000:
            raise HTTPException(status_code=400, detail="Speed Post cannot exceed 35 kg.")

    elif art == "parcel":
        slabs = max(1, int((w + 499.999) // 500))
        base = 19.0 + ((slabs - 1) * 16.0)
        if w > 4000:
            reg = 17.0
            conditions.append("Parcels exceeding 4 kg must be compulsorily registered.")
        conditions.append("Unregistered parcel limit: 4 kg. Branch Post Office booked limit: 10 kg. General limit: 20 kg.")
        if w > 20000:
            raise HTTPException(status_code=400, detail="General parcel cannot exceed 20 kg.")
    else:
        raise HTTPException(status_code=400, detail=f"Unknown article type: {art}")

    total = base + reg + gst
    return TariffResponse(
        article_type=art,
        weight_grams=w,
        base_postage=base,
        registration_fee=reg,
        tax_gst=gst,
        total_payable=round(total, 2),
        conditions=conditions
    )

# ─────────────────────────────────────────────────────────────────────────────
# 2. POSB SAVINGS SCHEMES & INTEREST RATES
# ─────────────────────────────────────────────────────────────────────────────

@app.get("/api/v1/schemes/posb")
def get_posb_schemes():
    return {
        "quarter": "Q2 FY 2026-27",
        "ministry": "Ministry of Finance / Department of Posts",
        "schemes": [
            {"code": "SB", "name": "Post Office Savings Account", "rate": "4.0% p.a.", "min_deposit": 500, "compounding": "Annual", "tax_benefit": "80TTA up to ₹10,000"},
            {"code": "RD", "name": "5-Year Recurring Deposit", "rate": "6.7% p.a.", "min_deposit": 100, "compounding": "Quarterly", "maturity_years": 5},
            {"code": "TD-1", "name": "1-Year Time Deposit", "rate": "6.9% p.a.", "min_deposit": 1000, "compounding": "Quarterly, paid annual", "maturity_years": 1},
            {"code": "TD-2", "name": "2-Year Time Deposit", "rate": "7.0% p.a.", "min_deposit": 1000, "compounding": "Quarterly, paid annual", "maturity_years": 2},
            {"code": "TD-3", "name": "3-Year Time Deposit", "rate": "7.1% p.a.", "min_deposit": 1000, "compounding": "Quarterly, paid annual", "maturity_years": 3},
            {"code": "TD-5", "name": "5-Year Time Deposit", "rate": "7.5% p.a.", "min_deposit": 1000, "compounding": "Quarterly, paid annual", "maturity_years": 5, "tax_benefit": "80C"},
            {"code": "MIS", "name": "Monthly Income Scheme", "rate": "7.4% p.a.", "min_deposit": 1000, "max_single": 900000, "max_joint": 1500000, "maturity_years": 5},
            {"code": "SCSS", "name": "Senior Citizen Savings Scheme", "rate": "8.2% p.a.", "min_deposit": 1000, "max_limit": 3000000, "maturity_years": 5, "tax_benefit": "80C"},
            {"code": "PPF", "name": "Public Provident Fund", "rate": "7.1% p.a.", "min_deposit": 500, "max_annual": 150000, "maturity_years": 15, "tax_benefit": "EEE status (80C)"},
            {"code": "SSA", "name": "Sukanya Samriddhi Account", "rate": "8.2% p.a.", "min_deposit": 250, "max_annual": 150000, "maturity_years": 21, "tax_benefit": "EEE status (80C)"},
            {"code": "KVP", "name": "Kisan Vikas Patra", "rate": "7.5% p.a.", "min_deposit": 1000, "doubling_period_months": 115},
            {"code": "NSC", "name": "National Savings Certificate (VIII Issue)", "rate": "7.7% p.a.", "min_deposit": 1000, "maturity_years": 5, "tax_benefit": "80C"},
            {"code": "MSSC", "name": "Mahila Samman Savings Certificate", "rate": "7.5% p.a.", "min_deposit": 1000, "max_limit": 200000, "maturity_years": 2}
        ]
    }

# ─────────────────────────────────────────────────────────────────────────────
# 3. POSTAL ACADEMY SYLLABUS INDEX
# ─────────────────────────────────────────────────────────────────────────────

@app.get("/api/v1/academy/syllabus")
def get_syllabus():
    return {
        "title": "India Post Departmental Examination Curriculum",
        "cadres": ["Postal Assistant / Sorting Assistant", "Postman / Mail Guard", "MTS", "Inspector Posts"],
        "papers": {
            "paper_1": {
                "name": "Paper I: Basic Postal Knowledge & General Studies",
                "total_marks": 100,
                "duration_minutes": 60,
                "parts": [
                    {
                        "part": "Part A",
                        "title": "Basic Postal Knowledge",
                        "marks": 60,
                        "questions": 30,
                        "syllabus_sources": [
                            "Post Office Guide Part I (Clauses 1 to 14, 15 to 26, 27 to 37, 38 to 44, 45 to 55)",
                            "Postal Manual Volume V (Rules 1 to 57 — Definitions & General Principles)"
                        ]
                    },
                    {
                        "part": "Part B",
                        "title": "General Studies & Basic Arithmetic",
                        "marks": 40,
                        "questions": 20,
                        "syllabus_sources": [
                            "General Awareness & Current Affairs (10 marks)",
                            "Basic Arithmetic & Mathematical Aptitude (10 marks)"
                        ]
                    }
                ]
            },
            "paper_2": {
                "name": "Paper II: Mail Operations & Field Rules",
                "total_marks": 50,
                "duration_minutes": 45,
                "parts": [
                    {
                        "part": "Part A",
                        "title": "Mail & Delivery Operations",
                        "syllabus_sources": [
                            "Postal Manual Volume VI Part III (Mails & Sorting)",
                            "Postal Manual Volume VII (RMS Working Rules)"
                        ]
                    }
                ]
            }
        }
    }
