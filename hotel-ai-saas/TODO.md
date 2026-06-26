# Hotel AI Concierge SaaS — Implementation TODO

## Goal
Borrow/replicate the dashboard UX style from efferd.com, then implement the following capabilities in `hotel-ai-saas`: 
- Real room availability lookup
- M-Pesa integration
- Booking confirmation messages
- Human handoff dashboard
- Multi-hotel SaaS tenancy
- Sentiment analysis on complaints
- AI-generated management reports
- Voice calls and voice notes
- Website chat widget
- CRM integration
- Verify the code works end-to-end

---

## A) Database refactor + tenant scoping first (alphabetical)
- [ ] A1. Review existing Prisma schema and identify which tables must be tenant-scoped
  - Existing: `Conversation`, `Lead`, `Booking`
  - Missing: `Tenant`, `Hotel`, rooms/inventory, complaints, payments, handoff cases, voice events, chat sessions/messages, CRM mapping
- [ ] A2. Update `prisma/schema.prisma`
  - Add: `Tenant`, `Hotel`, `RoomType`/`Room` (minimum: room types), `Booking` tenant+hotel FK
  - Add: `Complaint` (sentiment fields)
  - Add: `Payment` (M-Pesa statuses)
  - Add: `HandoffCase`
  - Add: `VoiceEvent`
  - Add: `ChatSession`, `ChatMessage`
  - Add: CRM mapping tables (minimal viable)
- [ ] A3. Generate and apply migrations
  - Ensure `npx prisma migrate dev` succeeds
- [ ] A4. Add tenant authentication/identification middleware
  - Ensure every API query is filtered by `tenantId`
  - Ensure no cross-tenant data leakage
- [ ] A5. Update analytics KPI computation to be tenant-aware
  - `GET /api/analytics`
  - Preserve compatibility with current frontend behavior

---

## B) Integrate channels incrementally (alphabetical)
- [ ] B1. Availability lookup
  - [ ] B1a. Add backend endpoints (tenant + hotel + room type + date range)
  - [ ] B1b. Add overlap logic for bookings
- [ ] B2. CRM integration (foundation + minimal mapping)
  - [ ] B2a. Add integration settings storage (encrypted secrets approach)
  - [ ] B2b. Add provider-agnostic upsert hooks for leads/bookings
- [ ] B3. Human handoff flow
  - [ ] B3a. Add escalation/handoff case creation when AI decides to escalate
  - [ ] B3b. Add endpoints for handoff queue and case state transitions
- [ ] B4. M-Pesa integration
  - [ ] B4a. Add STK push initiation endpoint
  - [ ] B4b. Add M-Pesa webhook endpoint
  - [ ] B4c. Update booking confirmation pipeline after paid
- [ ] B5. Sentiment analysis on complaints
  - [ ] B5a. Add complaint ingestion endpoint(s)
  - [ ] B5b. Implement sentiment analysis using OpenAI (or other) and persist results
- [ ] B6. Voice calls and voice notes
  - [ ] B6a. Add ingestion endpoints for voice events/webhooks
  - [ ] B6b. Add transcription service
  - [ ] B6c. Link voice transcripts to chat/booking/handoff
- [ ] B7. Website chat widget
  - [ ] B7a. Add backend endpoints for chat message in/out
  - [ ] B7b. Persist chat sessions/messages
  - [ ] B7c. Add AI response + escalation routing
- [ ] B8. Booking confirmation messages
  - [ ] B8a. Implement message templates
  - [ ] B8b. Ensure confirmation is triggered after payment / confirmation state
  - [ ] B8c. Keep WhatsApp webhook working
- [ ] B9. AI-generated management reports
  - [ ] B9a. Add report model and generation endpoint
  - [ ] B9b. Use tenant+hotel scoping and include metrics from bookings/payments/complaints/handoff

---

## C) Update UI last
- [ ] C1. Replace dashboard layout with efferd-like structure
  - KPI cards, lists, widgets for availability, handoff queue, payments, complaints, voice, chat
- [ ] C2. Add new pages
  - Availability, Handoff, Payments, Complaints, Voice, Chat, CRM Integration settings, Management Reports
- [ ] C3. Wire frontend to new backend endpoints
  - Update `frontend/src/services/api.js` to include tenant auth
- [ ] C4. Ensure routing + navigation works

---

## Verification / “check it works”
- [ ] V1. Start backend + frontend locally
- [ ] V2. Confirm `/health` works
- [ ] V3. Confirm existing WhatsApp webhook still functions
- [ ] V4. Confirm dashboard loads and analytics endpoint responds
- [ ] V5. Confirm migrations and seed data (if any) work


