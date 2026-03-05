from fastapi import FastAPI, UploadFile, File, Form, Request
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
from typing import List
from fastapi.responses import FileResponse
from reportlab.lib.pagesizes import letter
from reportlab.pdfgen import canvas
import io
import os

# Import your custom modules
from modules.load_vectorstore import load_vectorstore, CHROMA_DIR, embed_model
from modules.llm import get_llm_chain
from modules.query_handlers import query_chain
from logger import logger

# Import Chroma to load the local database
from langchain_chroma import Chroma

app = FastAPI(title="RagBot2.0")

# Enable CORS for frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

# New Endpoint for RTI Generation
@app.post("/generate_rti/")
async def generate_rti(complaint: str = Form(...)):
    try:
        # 1. Setup RAG (Chroma + LLM)
        vectorstore = Chroma(persist_directory=CHROMA_DIR, embedding_function=embed_model)
        retriever = vectorstore.as_retriever(search_kwargs={"k": 5})
        chain = get_llm_chain(retriever)
        
        # 2. Ask the AI to draft the RTI (The AI will identify the Dept automatically)
        # We add a specific instruction here to ensure it finds the department
        prompt = f"Identify the relevant Indian Government Department and draft a formal RTI application for this complaint: {complaint}"
        result = query_chain(chain, prompt)
        rti_content = result["response"]

        # 3. Create PDF
        pdf_filename = "RTI_Draft.pdf"
        c = canvas.Canvas(pdf_filename, pagesize=letter)
        width, height = letter
        
        # Add a Title to the PDF
        c.setFont("Helvetica-Bold", 14)
        c.drawString(50, height - 50, "FORMAL RTI APPLICATION (Drafted by AI)")
        c.line(50, height - 55, 550, height - 55) # Horizontal line

        text_object = c.beginText(50, height - 80)
        text_object.setFont("Helvetica", 11)
        text_object.setLeading(14) # Line spacing
        
        for line in rti_content.split('\n'):
            if len(line) > 90:
                text_object.textLine(line[:90])
                text_object.textLine(line[90:])
            else:
                text_object.textLine(line)
        
        c.drawText(text_object)
        c.save()

        # Use BackgroundTasks if you want to delete the file after sending, 
        # but for now, simple FileResponse is fine.
        return FileResponse(pdf_filename, media_type='application/pdf', filename="RTI_Application.pdf")

    except Exception as e:
        logger.exception("RTI Generation Failed")
        return JSONResponse(status_code=500, content={"error": str(e)})
            
@app.middleware("http")
async def catch_exception_middleware(request: Request, call_next):
    try:
        return await call_next(request)
    except Exception as exc:
        logger.exception("UNHANDLED EXCEPTION")
        return JSONResponse(status_code=500, content={"error": str(exc)})

@app.post("/upload_pdfs/")
async def upload_pdfs(files: List[UploadFile] = File(...)):
    try:
        logger.info(f"Received {len(files)} files")
        # Uses the logic from load_vectorstore.py to process PDFs into Chroma
        load_vectorstore(files) 
        logger.info("Documents added to Chroma successfully")
        return {"message": "Files processed and local vectorstore updated"}
    except Exception as e:
        logger.exception("Error during PDF upload")
        return JSONResponse(status_code=500, content={"error": str(e)})

# Defined both with and without trailing slash to prevent 404 errors
@app.post("/query")
@app.post("/query/")
@app.post("/ask")
@app.post("/ask/")
async def ask_question(question: str = Form(...)):
    try:
        logger.info(f"Processing query: {question}")

        # 1. Load the local Chroma database
        vectorstore = Chroma(
            persist_directory=CHROMA_DIR, 
            embedding_function=embed_model
        )
        
        # 2. Initialize retriever
        retriever = vectorstore.as_retriever(search_kwargs={"k": 3})

        # 3. Create the LLM chain (from llm.py)
        chain = get_llm_chain(retriever)
        
        # 4. Get response (from query_handlers.py)
        result = query_chain(chain, question)

        logger.info("Query successful")
        return result

    except Exception as e:
        logger.exception("Error processing question")
        return JSONResponse(status_code=500, content={"error": str(e)})

@app.get("/")
def home():
    return {"message": "MediBot 2.0 API is running! Access /docs for the UI."}

@app.get("/test")
async def test():
    return {"message": "Testing successful!"}