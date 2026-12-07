"""
DAK 360 — Official Python Backend (FastAPI)
Knowledge Platform, Postal Academy, Tariffs, POSB Schemes & PLI Calculations
"""

from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Optional, List, Dict, Any
import os
import platform

# Single source for the app release. Overridable via APP_VERSION env on deploy.
APP_VERSION = os.environ.get("APP_VERSION", "1.15.0")
PYTHON_VERSION = platform.python_version()

app = FastAPI(
    title="DAK 360 Python API",
    description="Backend services for DAK 360 India Post Knowledge Platform",
    version=APP_VERSION,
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
        "version": APP_VERSION,
        "status": "healthy",
    }

@app.get("/health")
def health_check():
    return {"status": "ok", "runtime": "python-fastapi", "python_version": PYTHON_VERSION, "version": APP_VERSION}

import os

@app.get("/api/v1/health/db")
def db_health_check():
    db_url = os.getenv("DATABASE_URL", "").strip()
    if not db_url:
        return {
            "status": "unconfigured",
            "provider": "none",
            "message": "DATABASE_URL environment variable is not configured."
        }
    is_postgres = db_url.startswith("postgres://") or db_url.startswith("postgresql://")
    provider = "postgresql" if is_postgres else "other"
    if is_postgres:
        try:
            from sqlalchemy import create_engine, text
            sa_url = db_url.replace("postgres://", "postgresql://", 1)
            engine = create_engine(sa_url, pool_pre_ping=True, connect_args={"connect_timeout": 3})
            with engine.connect() as conn:
                res = conn.execute(text("SELECT 1")).scalar()
            return {
                "status": "connected",
                "provider": "postgresql",
                "result": res,
                "message": "PostgreSQL connection active."
            }
        except Exception as e:
            return {
                "status": "error",
                "provider": "postgresql",
                "error": str(e)[:120],
                "message": "PostgreSQL configured but connection attempt failed."
            }
    return {
        "status": "configured",
        "provider": provider,
        "message": f"Database configured ({provider})."
    }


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
        "quarter": "Q3 FY 2026-27 (1 Oct 2026 – 31 Dec 2026)",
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

# ─────────────────────────────────────────────────────────────────────────────
# 4. POSTAL LIFE INSURANCE (PLI & RPLI) SCHEMES
# ─────────────────────────────────────────────────────────────────────────────

@app.get("/api/v1/insurance/schemes")
def get_insurance_schemes():
    return {
        "verified_on": "2026-11-01",
        "pli": {
            "title": "Postal Life Insurance (PLI)",
            "eligibility": "Employees of Central/State Govt, Defence, Para-military, PSUs, Educational Institutions, Listed Companies",
            "max_sum_assured": 5000000,
            "min_sum_assured": 20000,
            "plans": [
                {"code": "WLA", "name": "Whole Life Assurance (Suraksha)", "bonus_per_thousand": 76, "min_age": 19, "max_age": 55},
                {"code": "EA", "name": "Endowment Assurance (Santosh)", "bonus_per_thousand": 52, "min_age": 19, "max_age": 55},
                {"code": "CWLA", "name": "Convertible Whole Life Assurance (Suvidha)", "bonus_per_thousand": 76, "min_age": 19, "max_age": 50},
                {"code": "AEA", "name": "Anticipated Endowment Assurance (Sumangal)", "bonus_per_thousand": 48, "terms": [15, 20]},
                {"code": "YUGAL", "name": "Joint Life Assurance (Yugal Suraksha)", "bonus_per_thousand": 52, "min_age": 21, "max_age": 45},
                {"code": "BJB", "name": "Children Policy (Bal Jeevan Bima)", "bonus_per_thousand": 52, "max_children": 2}
            ]
        },
        "rpli": {
            "title": "Rural Postal Life Insurance (RPLI)",
            "eligibility": "All persons residing in rural areas of India",
            "max_sum_assured": 1000000,
            "min_sum_assured": 10000,
            "plans": [
                {"code": "GWLA", "name": "Gram Suraksha (Whole Life)", "bonus_per_thousand": 60},
                {"code": "GEA", "name": "Gram Santosh (Endowment)", "bonus_per_thousand": 48},
                {"code": "GCWLA", "name": "Gram Suvidha (Convertible Whole Life)", "bonus_per_thousand": 60},
                {"code": "GAEA", "name": "Gram Sumangal (Anticipated Endowment)", "bonus_per_thousand": 45},
                {"code": "GP", "name": "Gram Priya (10-Year Rural PLI)", "bonus_per_thousand": 45},
                {"code": "GBJB", "name": "Gram Bal Jeevan Bima", "bonus_per_thousand": 48}
            ]
        }
    }

# ─────────────────────────────────────────────────────────────────────────────
# 5. POSTAL CIRCLES & JURISDICTION (23 CIRCLES + 1 BASE CIRCLE APS)
# ─────────────────────────────────────────────────────────────────────────────

@app.get("/api/v1/postal/circles")
def get_postal_circles():
    return {
        "total_circles": 23,
        "base_circle": {
            "code": "APS",
            "name": "Army Postal Service (Base Circle)",
            "headquarters": "New Delhi",
            "apo_units": ["56 APO (1 CBPO, New Delhi)", "99 APO (2 CBPO, Kolkata)"],
            "headed_by": "Additional Director General, Army Postal Service (Major General)"
        },
        "circles": [
            {"code": "AP", "name": "Andhra Pradesh", "hq": "Vijayawada", "jurisdiction": "Andhra Pradesh"},
            {"code": "AS", "name": "Assam", "hq": "Guwahati", "jurisdiction": "Assam"},
            {"code": "BR", "name": "Bihar", "hq": "Patna", "jurisdiction": "Bihar"},
            {"code": "CG", "name": "Chhattisgarh", "hq": "Raipur", "jurisdiction": "Chhattisgarh"},
            {"code": "DL", "name": "Delhi", "hq": "New Delhi", "jurisdiction": "Delhi"},
            {"code": "GJ", "name": "Gujarat", "hq": "Ahmedabad", "jurisdiction": "Gujarat, Dadra & Nagar Haveli and Daman & Diu"},
            {"code": "HR", "name": "Haryana", "hq": "Ambala", "jurisdiction": "Haryana"},
            {"code": "HP", "name": "Himachal Pradesh", "hq": "Shimla", "jurisdiction": "Himachal Pradesh"},
            {"code": "JK", "name": "Jammu & Kashmir", "hq": "Srinagar", "jurisdiction": "Jammu & Kashmir and Ladakh"},
            {"code": "JH", "name": "Jharkhand", "hq": "Ranchi", "jurisdiction": "Jharkhand"},
            {"code": "KA", "name": "Karnataka", "hq": "Bengaluru", "jurisdiction": "Karnataka"},
            {"code": "KL", "name": "Kerala", "hq": "Thiruvananthapuram", "jurisdiction": "Kerala and Lakshadweep"},
            {"code": "MP", "name": "Madhya Pradesh", "hq": "Bhopal", "jurisdiction": "Madhya Pradesh"},
            {"code": "MH", "name": "Maharashtra", "hq": "Mumbai", "jurisdiction": "Maharashtra and Goa"},
            {"code": "NE", "name": "North East", "hq": "Shillong", "jurisdiction": "Arunachal Pradesh, Manipur, Meghalaya, Mizoram, Nagaland, Tripura"},
            {"code": "OD", "name": "Odisha", "hq": "Bhubaneswar", "jurisdiction": "Odisha"},
            {"code": "PB", "name": "Punjab", "hq": "Chandigarh", "jurisdiction": "Punjab and Chandigarh (UT)"},
            {"code": "RJ", "name": "Rajasthan", "hq": "Jaipur", "jurisdiction": "Rajasthan"},
            {"code": "TN", "name": "Tamil Nadu", "hq": "Chennai", "jurisdiction": "Tamil Nadu and Puducherry"},
            {"code": "TS", "name": "Telangana", "hq": "Hyderabad", "jurisdiction": "Telangana"},
            {"code": "UT", "name": "Uttarakhand", "hq": "Dehradun", "jurisdiction": "Uttarakhand"},
            {"code": "UP", "name": "Uttar Pradesh", "hq": "Lucknow", "jurisdiction": "Uttar Pradesh"},
            {"code": "WB", "name": "West Bengal", "hq": "Kolkata", "jurisdiction": "West Bengal, Sikkim, Andaman & Nicobar Islands"}
        ]
    }

# ─────────────────────────────────────────────────────────────────────────────
# 6. SYSTEM & DEVELOPER INFORMATION
# ─────────────────────────────────────────────────────────────────────────────

@app.get("/api/v1/system/info")
def get_system_info():
    return {
        "platform": "DAK 360",
        "tagline": "डाक सेवा · जन सेवा",
        "developer": "Shankar Jadhav",
        "role": "Sole Developer, Architect & Designer",
        "version": APP_VERSION,
        "release_date": "2026-11-28",
        "architecture": {
            "frontend": "Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS",
            "backend": f"Python {PYTHON_VERSION} (FastAPI), Pydantic v2, Uvicorn ASGI",
            "python_version": PYTHON_VERSION,
            "deployment": "Docker on Render + Vercel PWA",
            "knowledge_base": "Post Office Guide Part I, PM Vol V, VI Pt III, VII, POSB CBS Manual"
        },
        "status": "operational"
    }
