Parth Srivastava
Website: https://parthml.in | Phone: +91 8887664156 | Email: parthsrivastava6112004@gmail.com
LinkedIn: https://www.linkedin.com/in/parth-srivastava-dsuser/ | GitHub: https://github.com/Parth-Srivastava-bithub

Professional Summary
AI/ML Engineer with 1 year of experience engineering agentic AI systems, including autonomous multi-agent orchestration, tool-driven workflows, and LLM-powered infrastructure. Built a multi-cloud GPU orchestration agent, a multi-agent SRE triage and evaluation system, multilingual RAG applications, and deployed 20+ AI models into production.

Skills
AI & LLM Systems: Google ADK, LangGraph, LangChain, RAG, Vector Databases, MCP, LLM Evaluation (LLM-as-a-Judge), Fine-Tuning (PEFT, QLoRA), Structured Outputs
Backend & Inference: FastAPI, Pydantic, SQLAlchemy, vLLM, PyTorch, Hugging Face, Server-Sent Events (SSE)
Databases & Caching: PostgreSQL, MongoDB, Redis
Cloud, DevOps & Testing: GCP (Compute Engine, VPC), Docker, CI/CD (GitHub Actions), Apache Airflow, Prometheus, Locust, Pytest, JWT Auth
Languages: Python, SQL, Java

Experience
AI/ML Engineer, 4Way Technologies (Nov 2025 – Nov 2026)
• Developed an AI-powered ETL recovery agent using Apache Airflow to monitor DAG failures, analyze execution logs, identify pipeline issues, generate fixes, and automate DAG restarts after validation.
• Deployed 20+ AI models using Docker, vLLM, and FastAPI on RunPod and Novita, while building Apache Airflow ETL pipelines with Bronze-Silver-Gold architecture to process 10K+ records daily.
• Developed a multilingual RAG chatbot with dynamic document ingestion, updates, deletion, and real-time knowledge synchronization.
• Conducted API load testing using Locust and monitored latency, throughput, and error rates with Prometheus; developed image generation workflows using Stable Diffusion, ComfyUI, and Automatic1111, serving 200+ users.

Projects
TracePilot – Multi-Agent SRE Triage & Eval System | Source Code: https://github.com/Parth-Srivastava-bithub/tracepilot
Python, Google ADK, Groq/OpenAI/Gemini (LiteLLM), FastAPI, React, Pydantic, Docker, Pytest, GCP
• Built a multi-agent SRE triage system using Google ADK (ParallelAgent, SequentialAgent, LlmAgent) with a Groq → OpenAI → Gemini fallback chain and live Docker Socket integration (logs, stack traces, CPU/RAM stats, health checks) to diagnose production containers on GCP with zero app-code changes.
• Developed a FastAPI backend and React diagnostic dashboard (BYOK model selector + per-provider API key support) with Human-in-the-Loop (HITL) approval gates, deterministic citation verification, and audit logging—auto-running safe diagnostics while gating critical container restarts/rollbacks behind human approval.
• Created a 36-scenario, 4-metric LLM evaluation suite (Tool Trajectory, LLM-as-a-Judge RCA, deterministic Grounding Check, Latency/Cost) achieving 100% tool trajectory, 100% category match (36/36), 93.6% RCA accuracy, and 95% citation grounding (P95 6.88s), backed by 28 Pytest tests and multi-stage Docker deployment on GCP.

Modeva – Multi-Cloud GPU Orchestrator | Live: https://app.34-47-207-124.sslip.io/ | Source Code: https://github.com/Parth-Srivastava-bithub/GPU_AGGREGATOR
Python, FastAPI, PostgreSQL, MongoDB Atlas, GCP, Docker Compose, LangChain, Groq, SSE, AES-256-GCM, PyJWT
• Built a unified multi-cloud GPU platform integrating RunPod, Vast.ai, Novita AI, and Hyperstack for GPU provisioning, storage management, and serverless endpoints.
• Developed a unified inference gateway to manage AI model deployment and inference requests across multiple cloud providers.
• Built automated scraping pipelines and GPU monitoring workers to track real-time pricing, regional availability, and datacenter stock, syncing data into MongoDB Atlas.
• Engineered an AI orchestration agent that provisions GPU resources from natural-language prompts using dependency planning and real-time streaming, with usage tracking, payment integration, and secure GCP deployment.

Awards & Achievements
Student Leader, SIH 2025 (2025)
• Led the team in Smart India Hackathon 2025, contributing to solution design and technical decision-making.

Education
Raj Kumar Goel Institute of Technology (Aug 2022 – Aug 2026)
Bachelor of Technology in Computer Science & Engineering (Data Science)
CGPA: 7.4 | Ghaziabad, UP
