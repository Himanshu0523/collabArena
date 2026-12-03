# ⚔️ CodeCollab Arena

**A real-time competitive coding platform built around head-to-head battles, collaborative coding sessions, matchmaking, and AI-assisted problem solving.**

CodeCollab Arena is a full-stack application with a React client and an Express-based backend split into independently started services. The API Gateway provides a single HTTP entry point for the client, while Socket.IO is used by the battle and matchmaking services for real-time communication.

<p align="center">
  <a href="https://github.com/Himanshu0523/collabArena/stargazers"><img src="https://img.shields.io/github/stars/Himanshu0523/collabArena?style=for-the-badge" alt="GitHub stars"></a>
  <a href="https://github.com/Himanshu0523/collabArena/network/members"><img src="https://img.shields.io/github/forks/Himanshu0523/collabArena?style=for-the-badge" alt="GitHub forks"></a>
  <a href="https://github.com/Himanshu0523/collabArena/issues"><img src="https://img.shields.io/github/issues/Himanshu0523/collabArena?style=for-the-badge" alt="GitHub issues"></a>
  <img src="https://img.shields.io/badge/Frontend-React%2019-149ECA?style=for-the-badge&logo=react" alt="React 19">
  <img src="https://img.shields.io/badge/Backend-Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js">
  <img src="https://img.shields.io/badge/Architecture-Microservices-6366F1?style=for-the-badge" alt="Microservices">
</p>

> **Project status:** Active development. The repository contains the client and 11 backend service entry points. Some integrations and roadmap items still require configuration or implementation; see [Roadmap](#roadmap).

---

## Contents

- [Overview](#overview)
- [Current features and modules](#current-features-and-modules)
- [Technology stack](#technology-stack)
- [Architecture](#architecture)
- [Repository structure](#repository-structure)
- [Prerequisites](#prerequisites)
- [Local setup](#local-setup)
- [Environment configuration](#environment-configuration)
- [Service ports](#service-ports)
- [API Gateway routes](#api-gateway-routes)
- [Useful commands](#useful-commands)
- [Roadmap](#roadmap)
- [Contributing](#contributing)

## Overview

CodeCollab Arena is designed to make algorithm practice more interactive. Instead of solving every problem alone, users can enter a coding arena, compete with another developer, follow live battle activity, and use an AI coach for hints.

The current codebase is organized into:

- A React single-page application under `client/`.
- An Express.js backend under `backend/`.
- An API Gateway that proxies requests to the backend services.
- MongoDB for persistent application data.
- Redis for queue/cache functionality where supported.
- Socket.IO for real-time battle and matchmaking communication.
- Judge0 integration in the execution service for running submitted code.
- An optional OpenAI API integration for AI coaching and hybrid-solution requests.

## Current features and modules

The frontend is organized into feature modules. The repository currently includes directories for:

| Module | Purpose |
|---|---|
| Authentication | Registration, login, token-based session handling |
| Battle | Battle room interface and live code collaboration |
| Matchmaking | Real-time matchmaking client |
| Problems | Coding problem experience |
| Code execution | Submit code to the execution API |
| AI Coach | Request hints and solution analysis |
| Leaderboard | Ranking interface |
| Profile and dashboard | User profile and activity views |
| Spectators | Spectator-facing module |
| Tournaments | Tournament module |
| Notifications | Notification UI |
| Analytics, anti-cheat, replay and cognitive fingerprint | Additional feature areas in the client |

The backend currently defines these services:

1. **API Gateway** — routes client HTTP requests to internal services.
2. **Auth Service** — registration, login, refresh-token, logout and current-user endpoints.
3. **User Service** — profile and user statistics endpoints.
4. **Battle Service** — battle records and Socket.IO battle events.
5. **Execution Service** — submits code to a configured Judge0 instance.
6. **Leaderboard Service** — leaderboard-related service.
7. **AI Coach Service** — AI hints and hybrid-solution endpoint, with a fallback response when no OpenAI key is configured.
8. **Problem Service** — problem-related service.
9. **Matchmaking Service** — matchmaking queue and challenge events.
10. **Tournament Service** — tournament-related service.
11. **Notification Service** — notification-related service.

> A module directory or service process does not automatically mean every planned feature is complete. Check the implementation and current [TODO list](TODO.md) before relying on a feature.

## Technology stack

### Frontend

- React 19
- Vite
- React Router
- Redux Toolkit and React Redux
- TanStack Query
- Material UI
- Tailwind CSS
- Monaco Editor
- Socket.IO Client
- Axios
- Framer Motion
- Recharts

### Backend

- Node.js
- Express 5
- MongoDB with Mongoose
- Redis with ioredis
- Socket.IO
- JSON Web Tokens (JWT)
- bcryptjs
- express-validator
- Helmet and CORS
- Winston and Morgan
- http-proxy-middleware
- Axios
- OpenAI API (optional)

### Infrastructure and integrations

- Docker Compose
- MongoDB 7
- Redis 7
- Judge0 API (required for code execution)

## Architecture

The client sends HTTP requests to the API Gateway on port `5000`. The gateway forwards requests to the matching service. Battle and matchmaking also expose Socket.IO connections for real-time interactions.

```mermaid
flowchart TB
    U[Browser / React Client<br/>Vite :5173] -->|HTTP /api/*| G[API Gateway :5000]
    U <-->|Socket.IO| B[Battle Service :5003]
    U <-->|Socket.IO /matchmaking| M[Matchmaking Service :5008]

    G --> A[Auth :5001]
    G --> P[User :5002]
    G --> B
    G --> E[Execution :5004]
    G --> L[Leaderboard :5005]
    G --> AI[AI Coach :5006]
    G --> PR[Problem :5007]
    G --> M
    G --> T[Tournament :5009]
    G --> N[Notification :5010]

    A --> DB[(MongoDB)]
    P --> DB
    B --> DB
    B --> R[(Redis)]
    M --> R
    E --> J[Judge0 API]
    AI --> O[OpenAI API<br/>optional]
```

### Request flow

1. The browser loads the React application from Vite.
2. The client sends API requests to the gateway.
3. The gateway proxies each `/api/<resource>` route to its configured service.
4. Services use MongoDB and/or Redis as required by their implementation.
5. Battle and matchmaking use Socket.IO for real-time events.
6. The execution service forwards code submissions to Judge0.

## Repository structure

```text
collabArena/
├── README.md
├── TODO.md
├── Concept_learn.md
├── backend/
│   ├── package.json
│   ├── package-lock.json
│   ├── .gitignore
│   ├── infrastructure/
│   │   └── docker/
│   │       └── docker-compose.yml
│   ├── shared/
│   │   ├── database.js
│   │   ├── redis.js
│   │   ├── middleware.js
│   │   ├── errors.js
│   │   └── logger.js
│   └── services/
│       ├── api-gateway/
│       ├── auth-service/
│       ├── user-service/
│       ├── battle-service/
│       ├── execution-service/
│       ├── leaderboard-service/
│       ├── ai-coach-service/
│       ├── problem-service/
│       ├── matchmaking-service/
│       ├── tournament-service/
│       └── notification-service/
└── client/
    ├── package.json
    ├── package-lock.json
    ├── index.html
    ├── vite.config.js
    └── src/
        ├── app/
        ├── features/
        ├── layouts/
        ├── pages/
        ├── routes/
        ├── shared/
        ├── App.jsx
        └── main.jsx
```

## Prerequisites

Install the following before starting the project:

- Node.js (use a current LTS release).
- npm (included with Node.js).
- Docker Desktop with the Linux container engine running, or local MongoDB and Redis installations.
- Git.

Optional integrations:

- An OpenAI API key for live AI-generated coaching responses.
- A reachable Judge0 instance for code execution.

## Local setup

Run commands from the repository root unless a command changes directory.

### 1. Clone the repository

```bash
git clone https://github.com/Himanshu0523/collabArena.git
cd collabArena
```

### 2. Start MongoDB and Redis

The checked-in Compose file defines MongoDB, Redis and a Judge0 container. For the basic application setup, start MongoDB and Redis:

```bash
docker compose -f backend/infrastructure/docker/docker-compose.yml up -d mongodb redis
```

Confirm the containers are running:

```bash
docker ps
```

### 3. Configure the backend

Create `backend/.env` using the template in [Environment configuration](#environment-configuration).

### 4. Install backend dependencies

```bash
cd backend
npm install
```

### 5. Start all backend services

```bash
npm run dev
```

The backend script starts the API Gateway and the ten domain services concurrently. Keep this terminal running.

### 6. Install and start the frontend

Open a second terminal at the repository root:

```bash
cd client
npm install
npm run dev
```

Open the Vite URL shown in the terminal. The default is:

- Client: http://localhost:5173
- API Gateway health: http://localhost:5000/health

## Environment configuration

Create a file at `backend/.env`. Do not commit this file or place real credentials in the README.

```dotenv
# Application
CLIENT_URL=http://localhost:5173

# MongoDB
MONGODB_URI=mongodb://localhost:27017/codecollab

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379
# REDIS_PASSWORD=

# Authentication — generate unique, long random values
JWT_SECRET=replace_with_a_long_random_secret
JWT_REFRESH_SECRET=replace_with_another_long_random_secret

# Optional AI integration
OPENAI_API_KEY=

# Judge0 endpoint used by the execution service
JUDGE0_URL=http://localhost:2358

# Optional service URL overrides.
# Defaults point to localhost on the ports listed below.
# AUTH_SERVICE_URL=http://localhost:5001
# USER_SERVICE_URL=http://localhost:5002
# BATTLE_SERVICE_URL=http://localhost:5003
# EXECUTION_SERVICE_URL=http://localhost:5004
# LEADERBOARD_SERVICE_URL=http://localhost:5005
# AI_SERVICE_URL=http://localhost:5006
# PROBLEM_SERVICE_URL=http://localhost:5007
# MATCHMAKING_SERVICE_URL=http://localhost:5008
# TOURNAMENT_SERVICE_URL=http://localhost:5009
# NOTIFICATION_SERVICE_URL=http://localhost:5010
```

Generate secrets instead of using the example values. For example, in PowerShell:

```powershell
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

Run it twice and use separate values for `JWT_SECRET` and `JWT_REFRESH_SECRET`.

**Important configuration notes**

- Backend services load environment variables from `backend/.env`.
- The API Gateway defaults to port `5000`; the service ports are listed below.
- The AI Coach has a non-OpenAI fallback response when `OPENAI_API_KEY` is not set.
- Code execution requires a working Judge0 API at `JUDGE0_URL`. The Compose file's Judge0 service uses a placeholder authentication token; configure Judge0 correctly before depending on that container.
- Never use the development JWT fallback secrets in a deployed environment.

## Service ports

| Service | Default port | Gateway prefix |
|---|---:|---|
| API Gateway | 5000 | Entry point |
| Auth | 5001 | `/api/auth` |
| User | 5002 | `/api/users` |
| Battle | 5003 | `/api/battles` |
| Execution | 5004 | `/api/execution` |
| Leaderboard | 5005 | `/api/leaderboard` |
| AI Coach | 5006 | `/api/ai` |
| Problem | 5007 | `/api/problems` |
| Matchmaking | 5008 | `/api/matchmaking` |
| Tournament | 5009 | `/api/tournaments` |
| Notification | 5010 | `/api/notifications` |

The Battle service exposes Socket.IO on its service port. Matchmaking exposes Socket.IO using the `/matchmaking` path.

## API Gateway routes

The gateway currently proxies these route prefixes:

| Prefix | Destination |
|---|---|
| `/api/auth/*` | Auth Service |
| `/api/users/*` | User Service |
| `/api/battles/*` | Battle Service |
| `/api/execution/*` | Execution Service |
| `/api/leaderboard/*` | Leaderboard Service |
| `/api/ai/*` | AI Coach Service |
| `/api/problems/*` | Problem Service |
| `/api/matchmaking/*` | Matchmaking Service |
| `/api/tournaments/*` | Tournament Service |
| `/api/notifications/*` | Notification Service |

Example health check:

```http
GET http://localhost:5000/health
```

Example authentication endpoints (through the gateway):

```http
POST http://localhost:5000/api/auth/register
POST http://localhost:5000/api/auth/login
POST http://localhost:5000/api/auth/refresh-token
POST http://localhost:5000/api/auth/logout
GET  http://localhost:5000/api/auth/me
```

Registration expects `username`, `email` and `password`. Login expects `email` and `password`. Protected endpoints require the authentication token as expected by the backend middleware.

## Useful commands

### Backend

Run from `backend/`:

| Command | Description |
|---|---|
| `npm install` | Install backend dependencies |
| `npm run dev` | Start all 11 backend processes |
| `npm run dev-gateway` | Start only the API Gateway |
| `npm run dev-auth` | Start only the Auth Service |
| `npm run dev-user` | Start only the User Service |
| `npm run dev-battle` | Start only the Battle Service |
| `npm run dev-execution` | Start only the Execution Service |
| `npm run dev-leaderboard` | Start only the Leaderboard Service |
| `npm run dev-ai` | Start only the AI Coach Service |
| `npm run dev-problem` | Start only the Problem Service |
| `npm run dev-matchmaking` | Start only the Matchmaking Service |
| `npm run dev-tournament` | Start only the Tournament Service |
| `npm run dev-notification` | Start only the Notification Service |

### Frontend

Run from `client/`:

| Command | Description |
|---|---|
| `npm install` | Install frontend dependencies |
| `npm run dev` | Start Vite development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

## Troubleshooting

**A service reports `EADDRINUSE`**

Another process is already listening on that service's port. Identify the process using the port and stop only the confirmed stale process before restarting the service.

PowerShell example for port `5003`:

```powershell
Get-NetTCPConnection -State Listen -LocalPort 5003 |
  Select-Object LocalAddress, LocalPort, OwningProcess

Get-Process -Id <PID>
```

**MongoDB connection fails**

- Confirm MongoDB is running: `docker ps`.
- Check `MONGODB_URI` in `backend/.env`.
- Confirm port `27017` is available.

**Redis connection fails**

- Confirm the Redis container is running.
- Check `REDIS_HOST` and `REDIS_PORT`.
- The shared Redis client has retry handling; services that depend on Redis may use reduced or fallback behavior when Redis is unavailable.

**Gateway returns 502**

- Confirm the target service is running on its configured port.
- Check the relevant service URL override in `backend/.env`.
- Read the backend terminal logs for the upstream connection error.

**Code execution fails**

- Confirm Judge0 is reachable at `JUDGE0_URL`.
- Check the Judge0 deployment's authentication and runtime configuration.
- The execution service supports the language identifiers configured in its source: JavaScript, Python, C++ and Java.

## Roadmap

The following items are recorded as future work in [TODO.md](TODO.md), not as claims of completed functionality:

- LeetCode problem integration and synchronization.
- Weakness analysis and personalized practice recommendations.
- Custom contest creation and an upsolving queue.
- Practice categories for JavaScript, Node.js, Express and MongoDB.
- Submission heatmaps and progress analytics.
- Domain-Driven Design and clearer bounded contexts.
- Clean Architecture boundaries and repository/use-case layers.
- Event-driven service communication.
- Distributed tracing, metrics and centralized observability.
- Kubernetes deployment and horizontal scaling.
- Anti-cheat, code similarity and recommendation capabilities.

## Contributing

Contributions, bug reports and feature suggestions are welcome.

1. Fork the repository.
2. Create a focused branch: `git checkout -b feat/your-feature`.
3. Make and test your changes.
4. Commit with a clear message: `git commit -m "feat: describe your change"`.
5. Push your branch and open a Pull Request.

Before submitting a change, please:

- Do not commit `.env` files, API keys, tokens or database credentials.
- Keep `package-lock.json` files in sync when dependencies change.
- Document new environment variables and service routes.
- Include reproduction steps for bug fixes.

## License

No root-level license file was present when this README was updated. Add a `LICENSE` file before declaring a repository license.

---

<p align="center">
  Built to make competitive programming more collaborative. ⚔️
</p>
