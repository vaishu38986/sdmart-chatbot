from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
from openai import OpenAI

app = FastAPI()

# Allow frontend/web access
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

client = OpenAI(api_key="YOUR_OPENAI_API_KEY_HERE")

# For receiving message
class ChatRequest(BaseModel):
    message: str

@app.post("/chat")
async def chat(req: ChatRequest):
    response = client.responses.create(
        model="gpt-4.1",
        input=[
            {
                "role": "system",
                "content": (
                    "You are SDMART AI — a professional assistant for computer sales. "
                    "You help with desktops, all-in-one PCs, gaming PCs, specs, pricing, "
                    "and customer solutions. Keep answers short, clear, and sales-friendly."
                ),
            },
            {"role": "user", "content": req.message},
        ],
    )

    reply = response.output[0].content[0].text
    return {"reply": reply}
