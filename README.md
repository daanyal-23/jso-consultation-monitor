# JSO Consultation Monitor — Prototype

A proof-of-concept implementation of the **HR Consultation Monitoring Agent (JCM Agent)** for  
**JSO Phase-2: Agentic Career Intelligence Development**.

This prototype demonstrates how AI agents can monitor consultation quality in real-time and generate structured feedback to improve candidate outcomes and HR performance.

---

## What This Prototype Demonstrates

- 🗨️ **Live Consultation Chat Interface**  
  Simulated HR Consultant ↔ Candidate interaction

- 📊 **Real-Time Analysis (Simulated AI Logic)**  
  Continuous evaluation of:
  - Tone
  - Professionalism
  - Candidate Engagement

- 🟢🟡🔴 **Live Quality Indicator**  
  Colour-coded status (Green / Amber / Red) visible to the HR Consultant

- 📄 **Post-Session Report Card**
  - Composite scores
  - Quality tier (Excellent / Good / Needs Improvement / Flagged)
  - Coaching recommendation
  - Candidate action items

---

## How It Works

```mermaid
Consultation Chat
        ↓
Real-Time Analysis (Simulated AI)
        ↓
Live Indicator Updates
        ↓
Session End
        ↓
Final Evaluation + Report Generation
```
The system simulates an event-driven agent workflow, aligned with the architecture proposed in the assignment.

## Tech Stack

- Frontend: Next.js + TypeScript + Tailwind CSS

- Backend: Next.js API Routes

- Analysis Layer: Simulated AI logic (demo mode)

- Deployment: Vercel

## Demo Mode 

This prototype runs in a controlled demo mode:

Uses predefined consultation scenarios to simulate realistic sessions

Ensures consistent demonstration of:

- engagement drop

- tone variation

- recovery patterns

- Custom inputs are supported but may follow the scripted flow

This deployed version uses simulated analysis logic to demonstrate the workflow.
In production, the agent would process fully dynamic, real-time consultation streams using LLM APIs.

## Local Setup

1) Clone the repository:
```bash
git clone https://github.com/daanyal-23/jso-consultation-monitor.git
cd https://github.com/daanyal-23/jso-consultation-monitor.git
```
2) Install dependencies:
```bash
npm install
```
3) Run the development server:
```bash
npm run dev
```
4) Open in browser:
```bash
http://localhost:3000
```

## Deployment (Vercel)

- Push the repository to GitHub

- Go to https://vercel.com

- Import the project

- Click Deploy 

No environment variables are required for this demo version.

## 🔁 AI Provider Note

This prototype uses **simulated AI responses** for deployment and demonstration purposes.

The production architecture (as defined in the assignment) uses Anthropic Claude models (or equivalent LLMs).

The system is designed such that:

- prompt structure

- API interaction

- response format

are fully interchangeable, allowing seamless integration with real AI providers in production.

## 🧩 Alignment with JSO Phase-2

This prototype directly implements the core idea of Agentic JSO:

- Moves from static evaluation → continuous monitoring

- Introduces real-time feedback loops

- Enables data-driven consultation quality control

- Bridges the gap between CV evaluation and career guidance execution

## 📌 Author

Syed Daanyal Pasha <br>
Candidate — Agentic AI Engineer Intern <br>
AariyaTech Corp Private Limited