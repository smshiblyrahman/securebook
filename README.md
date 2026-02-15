# Securebook

A secure, scalable social networking platform (Facebook-style clone) with microservices architecture.

## Tech Stack

- **Frontend**: Next.js 14 (App Router), TypeScript, Tailwind CSS, Zustand, React Query
- **Backend**: Node.js, Express, TypeScript
- **Databases**: PostgreSQL, Redis (with more planned: MongoDB, Elasticsearch, etc.)
- **API Gateway**: JWT auth, rate limiting, service routing

## Project Structure

```
securebook/
├── frontend/                 # Next.js app (port 3000 in dev, or 3100 in Docker)
├── backend/
│   ├── api-gateway/          # Port 3000 (or 3000 when frontend runs elsewhere)
│   ├── user-service/         # Port 3001 – auth, profiles, friends
│   ├── post-service/         # Port 3002 – posts CRUD
│   └── feed-service/         # Port 3003 – feed aggregation
├── database/schemas/postgres/
├── infrastructure/
│   └── docker-compose.yml
└── docs/
```

## Quick Start (Local)

### 1. Database and Redis

Using Docker for Postgres and Redis only:

```bash
cd infrastructure
docker-compose up -d postgres redis
```

Or run Postgres and Redis locally and create a database named `securebook` with user `admin` / password `password`.

### 2. Run database migrations

Apply the SQL schemas in `database/schemas/postgres/` in order: `01_users.sql`, `02_friendships.sql`, `03_posts.sql` (or use the unnumbered `users.sql`, `friendships.sql`, `posts.sql` in that order).

```bash
psql -h localhost -U admin -d securebook -f database/schemas/postgres/01_users.sql
psql -h localhost -U admin -d securebook -f database/schemas/postgres/02_friendships.sql
psql -h localhost -U admin -d securebook -f database/schemas/postgres/03_posts.sql
```

### 3. Environment

Copy `.env.example` to `.env` in the repo root (or in each service directory) and set:

- `DATABASE_URL` – Postgres connection string
- `REDIS_URL` – Redis URL (optional for gateway; falls back to in-memory rate limit)
- `JWT_SECRET` – same value for gateway and all services

### 4. Backend services

From the repo root:

```bash
cd backend/user-service && npm install && npm run dev
# In other terminals:
cd backend/post-service && npm install && npm run dev
cd backend/feed-service && npm install && npm run dev
cd backend/api-gateway && npm install && npm run dev
```

Gateway runs on **3000**, user on **3001**, post on **3002**, feed on **3003**.

### 5. Frontend

```bash
cd frontend
npm install
npm run dev
```

Set `NEXT_PUBLIC_API_URL=http://localhost:3000` so the app talks to the API gateway.

### 6. Use the app

- Open **http://localhost:3000** (or the port Next.js prints, e.g. 3000 if gateway is on another port).
- Sign up at **/register**, then log in.
- Create posts and view the feed at **/feed**.

## Quick Start (Docker)

From the repo root:

```bash
cd infrastructure
docker-compose up -d
```

This starts Postgres, Redis, API Gateway, user-service, post-service, and feed-service. Run the frontend locally (see step 5 above) with `NEXT_PUBLIC_API_URL=http://localhost:3000`.

## API Overview

- **Auth**: `POST /api/users/auth/register`, `POST /api/users/auth/login`, `POST /api/users/auth/refresh`
- **Users**: `GET /api/users/profile`, `PUT /api/users/profile`, `GET /api/users/search?q=...`
- **Friends**: `GET /api/users/friends/friends`, `POST /api/users/friends/requests` (body: `{ friendId }`), etc.
- **Posts**: `GET /api/posts`, `POST /api/posts` (body: `{ content, visibility }`)
- **Feed**: `GET /api/feed?page=1&limit=20`

All protected routes require header: `Authorization: Bearer <accessToken>`.

## Documentation

- [API details](docs/API.md) (when added)
- [Architecture](docs/ARCHITECTURE.md) (when added)
- [Deployment](docs/DEPLOYMENT.md) (when added)

## License

MIT
