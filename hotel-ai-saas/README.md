# Hotel AI Concierge SaaS

Hotel AI Concierge SaaS is a multi-channel hotel guest messaging and concierge platform that combines an AI receptionist with human handoff and hotel operations tooling.

## What this app does
- Provides a backend Express API powering concierge conversations and operational workflows.
- Offers a React/Vite dashboard for monitoring KPIs and managing key workflows.
- Uses Prisma/PostgreSQL for persistence (conversations, analytics, and integration scaffolding).

## Core features (Phase 1 MVP)
- **WhatsApp concierge**: receive guest messages via webhook and respond via an AI concierge flow.
- **AI concierge dashboard**: dashboard KPIs such as conversation counts, AI resolution rate, staff-handled counts, and booking lead/revenue estimates (demo-style metrics).
- **Analytics endpoint**: KPI data for the dashboard.
- **Human handoff workflow (scaffold)**: handoff queue/case management pages and routes (integration placeholders).
- **Payments workflow (scaffold)**: M-Pesa STK push initiation endpoint and webhook placeholder.
- **Complaints workflow (scaffold)**: complaint ingestion and sentiment analysis scaffold.
- **Voice workflow (scaffold)**: voice ingestion/transcription flow scaffold.
- **Chat workflow (scaffold)**: chat sessions/messages and AI response routing scaffold.
- **CRM workflow (scaffold)**: CRM integration endpoints and mapping/settings scaffolding.
- **Reporting workflow (scaffold)**: AI management report generation endpoint scaffolding.

## Channels covered
- WhatsApp
- Website/chat (widget-style endpoints scaffold)
- Voice (endpoints scaffold)
- In-app dashboard management

## Local running
A quickstart is available in this repository for running Postgres (Docker) plus backend + frontend.


