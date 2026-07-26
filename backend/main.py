from fastapi import FastAPI
from fastapi.responses import StreamingResponse
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
from groq import Groq
import os

load_dotenv()

app = FastAPI(title="ArchAI API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

client = Groq(api_key=os.getenv("GROQ_API_KEY"))


@app.get("/")
def home():
    return {"message": "ArchAI Backend Running"}


@app.post("/generate")
def generate(data: dict):

    prompt = f"""
You are a Senior Software Architect at a top technology company.

Design a production-ready architecture for the following application:

Application:
{data.get("appDescription")}

Your goal is to create a professional software architecture document that a development team can directly use.

Analyze the application and provide:

# Overview
Explain the purpose of the system, target users, and major challenges.

# System Requirements

## Functional Requirements
List the main features of the system.

## Non-Functional Requirements
Include performance, scalability, availability, and reliability requirements.

## Security Requirements
Include authentication, authorization, and data protection requirements.

# Recommended Tech Stack
Choose technologies and explain WHY each technology is suitable.

# High Level Architecture

Describe:
- Major system components
- How components communicate
- Request flow from user to backend
- External services integration

Include a Mermaid flowchart diagram.

IMPORTANT MERMAID RULES:
- Use ONLY graph LR format.
- Do NOT use participant.
- Do NOT use sequenceDiagram.
- Do NOT use any other Mermaid diagram type.

Example:
Example:

```mermaid
graph LR
A[User] --> B[Frontend]
B --> C[Backend]
C --> D[(Database)]
```


# Frontend Architecture

Explain:
- Framework choice
- UI structure
- State management
- Frontend responsibilities


# Backend Architecture

Explain:
- API layer
- Business logic layer
- Service structure
- Background jobs if required
- Communication between services


# Database Design

Provide:
- Database choice and justification
- Main entities/tables/collections
- Relationships between entities


# API Design

Provide important APIs with:
- HTTP method
- Endpoint
- Purpose
- Request/Response description


# Authentication and Security

Explain:
- Authentication method
- Authorization
- Data protection
- Security best practices


# Deployment Architecture

Explain production deployment using cloud services.

Include:
- Frontend hosting
- Backend hosting
- Database hosting
- Storage
- CI/CD pipeline

Include a Mermaid deployment diagram.

IMPORTANT MERMAID RULES:
- Use ONLY graph LR format.
- Do NOT use participant.
- Do NOT use sequenceDiagram.

Example:
Example:

```mermaid
graph LR
A[User] --> B[Load Balancer]
B --> C[Backend]
C --> D[(Database)]
```

# Scaling Strategy

Explain:
- Load balancing
- Caching
- Database scaling
- Monitoring
- Handling increased users


# Future Improvements

Suggest possible advanced features.

Formatting rules:
- Use clean Markdown.
- Use tables wherever useful.
- Be specific.
- Avoid generic explanations.
"""
   
    response = client.chat.completions.create(
    model="llama-3.3-70b-versatile",
    messages=[
        {
            "role": "system",
            "content": "You are an expert software architect."
        },
        {
            "role": "user",
            "content": prompt
        }
    ],
    temperature=0.3,
    stream=True
)

    def generate_stream():
        for chunk in response:
            content = chunk.choices[0].delta.content

            if content:
                yield content

    return StreamingResponse(
        generate_stream(),
        media_type="text/plain"
    )