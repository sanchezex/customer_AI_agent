# Hotel AI Concierge SaaS

This repo contains the **hotel-ai-saas** production-oriented architecture.

Phase 1 MVP lives under:
- `hotel-ai-saas/backend`
- `hotel-ai-saas/frontend`
- `hotel-ai-saas/prisma`
- `hotel-ai-saas/knowledge-base`

Quickstart (Docker Postgres + backend):
```bash
cd hotel-ai-saas
docker compose -f docker/docker-compose.yml up -d

cd backend
cp .env.example .env
npm i
npx prisma generate
npx prisma migrate dev
npm run dev
```

Frontend:
```bash
cd ../frontend
npm i
npm run dev
```


