
from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import uvicorn
import os
import re
from typing import List, Dict

# Hypothetical OCR library - using pytesseract as a placeholder
# In a real env, ensure 'tesseract' binary is installed
try:
    import pytesseract
    from PIL import Image
    import io
except ImportError:
    pytesseract = None

app = FastAPI(title="LoanGuard AI Backend")

# Enable CORS for Next.js frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, restrict to frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# RBI Guideline Logic (moved to backend for "ML/AI workflows")
RBI_GUIDELINES = {
    "PREPAYMENT": {
        "pattern": r"(pre[- ]?payment penalty|pre[- ]?payment charges|early repayment fee)",
        "summary": "RBI prohibits prepayment penalties on microfinance loans.",
        "risk": "PREDATORY"
    },
    "RECOVERY": {
        "pattern": r"(any time|outside working hours|visit residence|recovery 24/7)",
        "summary": "Coercive recovery or contact outside 9 AM - 6 PM is illegal.",
        "risk": "PREDATORY"
    },
    "COLLATERAL": {
        "pattern": r"(collateral|security deposit|blank cheque|original documents)",
        "summary": "Microfinance loans must be collateral-free.",
        "risk": "WARNING"
    }
}

@app.get("/")
async def root():
    return {"message": "LoanGuard AI FastAPI Backend is running"}

@app.post("/analyze")
async def analyze_contract(file: UploadFile = File(...)):
    if not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="Only image files are supported currently.")

    contents = await file.read()
    
    # Perform OCR
    extracted_text = ""
    if pytesseract:
        try:
            image = Image.open(io.BytesIO(contents))
            extracted_text = pytesseract.image_to_string(image)
        except Exception as e:
            # Fallback for demo if tesseract binary is missing
            extracted_text = "MOCK: This contract includes a pre-payment penalty. Recovery agents may visit any time."
    else:
        # Fallback for demo environment
        extracted_text = "MOCK: High interest rates and prepayment penalties detected."

    # Analyze text
    findings = []
    for key, rule in RBI_GUIDELINES.items():
        if re.search(rule["pattern"], extracted_text, re.IGNORECASE):
            findings.append({
                "clause": key,
                "risk": rule["risk"],
                "summary": rule["summary"],
                "recommendation": "Consult RBI Sachet portal for grievance redressal."
            })

    return {
        "text": extracted_text[:500] + "...", 
        "findings": findings,
        "score": "High Risk" if any(f["risk"] == "PREDATORY" for f in findings) else "Moderate Risk"
    }

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
