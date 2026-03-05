from langchain_core.prompts import PromptTemplate
from langchain_classic.chains import RetrievalQA
from langchain_groq import ChatGroq
import os
from dotenv import load_dotenv

load_dotenv()

GROQ_API_KEY = os.getenv("GROQ_API_KEY")

def get_llm_chain(retriever):
    # Use the newer model name as discussed previously
    llm = ChatGroq(groq_api_key=GROQ_API_KEY, model_name="llama-3.3-70b-versatile")

    template = """
    You are an expert RTI (Right to Information) Consultant in India.
    Your task is to draft a formal RTI application based on the user's complaint and the provided evidence context.

    STEPS:
    1. Identify the correct Government Department/Department of Public Authority based on the complaint.
    2. Draft the "Information Sought" section clearly and concisely.
    3. Use formal legal language.

    🔍 EVIDENCE CONTEXT:
    {context}

    🙋‍♂️ USER COMPLAINT:
    {question}

    ---
    Draft the RTI in the following format:
    TO: Public Information Officer, [Identified Department Name]
    ADDRESS: [Identify appropriate local/state authority address based on context]
    
    SUBJECT: Application under Section 6(1) of the RTI Act, 2005.
    
    PARTICULARS OF INFORMATION SOUGHT:
    1. [Specific Point 1]
    2. [Specific Point 2]
    ...
    
    ---
    """
    prompt = PromptTemplate(input_variables=["context", "question"], template=template)

    return RetrievalQA.from_chain_type(
        llm=llm,
        chain_type="stuff",
        retriever=retriever,
        chain_type_kwargs={"prompt": prompt},
        return_source_documents=True
    )
