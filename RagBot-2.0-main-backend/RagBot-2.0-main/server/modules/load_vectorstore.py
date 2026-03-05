import os
from pathlib import Path
from dotenv import load_dotenv

from langchain_community.document_loaders import PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_chroma import Chroma

# Load environment variables
load_dotenv()

# We only need the Groq key now for the Chat part later
GROQ_API_KEY = os.getenv("GROQ_API_KEY")

UPLOAD_DIR = "./uploaded_pdfs"
CHROMA_DIR = "./chroma_db"  # Folder where your "memory" will be saved
os.makedirs(UPLOAD_DIR, exist_ok=True)

# 1. Initialize the Embedding Model (Runs on your CPU/GPU for free)
# This replaces GoogleGenerativeAIEmbeddings
embed_model = HuggingFaceEmbeddings(model_name="all-MiniLM-L6-v2")

def load_vectorstore(uploaded_files):
    all_chunks = []
    
    # Process each uploaded PDF
    for file in uploaded_files:
        save_path = Path(UPLOAD_DIR) / file.filename
        with open(save_path, "wb") as f:
            f.write(file.file.read())
        
        # Load and Split
        loader = PyPDFLoader(str(save_path))
        documents = loader.load()
        
        splitter = RecursiveCharacterTextSplitter(chunk_size=500, chunk_overlap=50)
        chunks = splitter.split_documents(documents)
        all_chunks.extend(chunks)

    # 2. Create the Local Chroma Database
    # This replaces the Pinecone upload logic
    print(f"📦 Creating local database with {len(all_chunks)} chunks...")
    vectorstore = Chroma.from_documents(
        documents=all_chunks,
        embedding=embed_model,
        persist_directory=CHROMA_DIR
    )
    
    print("✅ Vectorstore created locally in ./chroma_db")
    return vectorstore

# Helper to load the database later without re-processing PDFs
def get_vectorstore():
    return Chroma(
        persist_directory=CHROMA_DIR, 
        embedding_function=embed_model
    )