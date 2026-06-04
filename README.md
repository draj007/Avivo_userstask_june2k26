# User Task (Frontend + Backend)

This repository contains:

- `frontend/` → React app (Vite) that consumes `https://dummyjson.com/users` and provides local add/delete/search/refresh.
- `backend/` → Node.js (Express) API that serves users from MySQL (mimicking required fields).

## Quick Start

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Backend

```bash
cd backend
npm install
cp .env.example .env
# configure .env
mysql -u root -p < db/schema.sql
mysql -u root -p < db/seed.sql
npm run dev
```
