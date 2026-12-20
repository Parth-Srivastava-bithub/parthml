# Parth Srivastava — AI/ML & Agentic AI Engineer Portfolio (`parthml.in`)

Interactive portfolio website for **Parth Srivastava**, showcasing Agentic AI systems, multi-agent SRE triage, multi-cloud GPU orchestration, RAG pipelines, and production LLM serving.

## Highlights
- **TracePilot (`logger_agents`)**: Multi-Agent SRE Triage & Evaluation System built with Google ADK (`TriageCoordinator`, `ParallelInvestigator`), `RemediationGuard` HITL approval gates, Pydantic v2 contracts, and a 4-metric eval suite.
- **Modeva (`GPU_AGGREGATE`)**: Multi-Cloud GPU Orchestrator & OpenAI-compatible serverless inference gateway across RunPod, Vast.ai, Novita AI, and Hyperstack with MongoDB Atlas sync, AES-256-GCM vault, and GCP Docker Compose deployment.
- **Interactive AI Playground**: Client-side simulators for TracePilot SRE triage + HITL Approve/Reject, Modeva Multi-Cloud Stack Planning, and Qwen2.5-0.5B JSON Extraction.
- **Earlier ML & LLM Builds**: Qwen2.5-0.5B QLoRA Fine-Tuning (`Yellowforesty/qwen2.5-json-extractor-p0`), GenData (`SDV TVAE` + `LangGraph`), Say Voice AI Agent, and Butterfly CLI.

## Branches & UI Versions
| Branch | Commit / Base | Description |
| :--- | :--- | :--- |
| `main` | Active (`parthml.in`) | Swiss editorial dark charcoal (`#181A1B`) + pure black Hero (`#000000`) with generated 3D/glassmorphic project cover artworks (`assets/projects/*.jpg`). |
| `main_v1` | `9585853` | Same Swiss editorial layout & theme, with **expressive inline SVG architecture diagrams** on all 6 project cards (self-explanatory component flows for TracePilot, Modeva, GenData, Say, Qwen2.5, and Butterfly). |

To preview or restore the expressive SVG diagram version (`main_v1`):
```bash
git checkout main_v1
```
Or restore `main_v1` project cards back onto `main`:
```bash
git checkout main_v1 -- index.html styles.css
```

## Local Preview
Open `index.html` in a browser or serve locally:
```bash
npx http-server . -p 8888
```
