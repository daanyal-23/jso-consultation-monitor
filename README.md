# JSO Consultation Monitor — Prototype

A proof-of-concept prototype of the **HR Consultation Monitoring Agent** for JSO Phase-2: Agentic Career Intelligence Development.

## What This Demonstrates

- Live consultation chat interface with HR Consultant and Candidate views
- Real-time tone, professionalism, and engagement scoring via AI analysis
- Live colour-coded quality indicator (Green / Amber / Red) visible only to the HR Consultant
- Post-session report card with composite scores, coaching note, and candidate action items

## Tech Stack

- **Frontend:** Next.js + TypeScript + Tailwind CSS
- **Backend:** Next.js API routes
- **AI Analysis:** OpenAI GPT-4o-mini (prototype substitute for Anthropic Claude models in production)
- **Deployment:** Vercel

## Setup

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env.local` file:
   ```
   OPENAI_API_KEY=your_openai_api_key_here
   ```
4. Run locally:
   ```bash
   npm run dev
   ```
5. Open [http://localhost:3000](http://localhost:3000)

## Deployment to Vercel

1. Push this repository to GitHub
2. Go to [vercel.com](https://vercel.com) and import the repository
3. Add `OPENAI_API_KEY` as an environment variable in Vercel project settings
4. Deploy

## Note on AI Provider

This prototype uses OpenAI GPT-4o-mini for API accessibility during development. The production architecture documented in the JSO Phase-2 assignment uses Anthropic Claude models. The integration approach and prompt structure are identical and can be swapped to Claude in production.
