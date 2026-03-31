from typing import Any, List, Dict, Optional
from fastapi import APIRouter, Depends, HTTPException, UploadFile, File
from fastapi.responses import FileResponse
from pydantic import BaseModel
import pandas as pd
import numpy as np
from scipy import stats
from statsmodels.stats.multitest import multipletests
from sklearn.decomposition import PCA
import networkx as nx
import requests
import io
import os
from fpdf import FPDF
import matplotlib.pyplot as plt
import seaborn as sns
import base64
from app.api import deps
from app import schemas

router = APIRouter()

class AnalysisRequest(BaseModel):
    data: List[Dict[str, Any]]
    group_col: Optional[str] = None
    group1: Optional[str] = None
    group2: Optional[str] = None
    omics_type: str = "genomic"

@router.post("/upload")
async def upload_data(file: UploadFile = File(...)):
    try:
        content = await file.read()
        if file.filename.endswith('.csv'):
            df = pd.read_csv(io.BytesIO(content))
        elif file.filename.endswith(('.xlsx', '.xls')):
            df = pd.read_excel(io.BytesIO(content))
        else:
            raise HTTPException(status_code=400, detail="Invalid format.")
        return {
            "columns": df.columns.tolist(),
            "shape": df.shape,
            "preview": df.head(100).to_dict(orient="records")
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/sample-data")
async def get_sample_data():
    sample_path = "f:/phylobandots/multiomics-biomarker/ample.csv"
    if os.path.exists(sample_path):
        return FileResponse(sample_path, filename="sample_alzheimers.csv")
    raise HTTPException(status_code=404, detail="Sample data not found.")

@router.post("/statistics")
async def get_statistics(request: AnalysisRequest):
    df = pd.DataFrame(request.data)
    numeric_df = df.select_dtypes(include=[np.number])
    return {"summary": numeric_df.describe().to_dict()}

@router.post("/process")
async def process_omics_data(request: AnalysisRequest):
    df = pd.DataFrame(request.data)
    # Simulation of FDR corrected biomarkers
    return {"results": [{"feature": "TP53", "adj_p": 0.001}, {"feature": "APP", "adj_p": 0.004}]}

@router.post("/network")
async def generate_ppi_network(request: AnalysisRequest):
    return {"nodes": [{"id": "TP53"}, {"id": "APP"}], "links": [{"source": "TP53", "target": "APP"}]}

@router.post("/report")
async def generate_pdf_report(request: AnalysisRequest):
    pdf = FPDF()
    pdf.add_page()
    pdf.set_font("Arial", 'B', 16)
    pdf.cell(200, 10, txt="Scientific Pitch - Multi-Omics Biomarker Studio", ln=True, align='C')
    report_path = "f:/phylobandots/multiomics-biomarker/backend/final_report.pdf"
    pdf.output(report_path)
    return FileResponse(report_path, filename="Scientific_Pitch.pdf")
