# ⚔️ CodeCollab Arena

<p align="center">
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=800&size=36&duration=3000&pause=1000&color=3B82F6&center=true&vCenter=true&width=800&lines=CODECOLLAB+ARENA;WHERE+CODE+MEETS+COMPETITION;BUILD+%C2%B7+BATTLE+%C2%B7+IMPROVE" alt="CodeCollab Arena animated heading" />
</p>

<p align="center">
  <b>A competitive programming and real-time collaboration platform for developers.</b>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Architecture-Microservices-3B82F6?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Real--Time-Socket.IO-10B981?style=for-the-badge&logo=socket.io&logoColor=white" />
  <img src="https://img.shields.io/badge/AI-Coach-8B5CF6?style=for-the-badge" />
  <img src="https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge" />
</p>

<p align="center">
  <a href="https://github.com/Himanshu0523/collabArena/stargazers">
    <img src="https://img.shields.io/github/stars/Himanshu0523/collabArena?style=social" alt="GitHub stars" />
  </a>
  <a href="https://github.com/Himanshu0523/collabArena/network/members">
    <img src="https://img.shields.io/github/forks/Himanshu0523/collabArena?style=social" alt="GitHub forks" />
  </a>
  <a href="https://github.com/Himanshu0523/collabArena/issues">
    <img src="https://img.shields.io/github/issues/Himanshu0523/collabArena" alt="GitHub issues" />
  </a>
</p>

---

## 🎯 Overview

**CodeCollab Arena** is a competitive coding platform where developers battle each other on programming problems in real time, get guidance from an AI coach, and track their progress through rankings.

Instead of practising in isolation, players are matched against opponents of similar skill, see live battle events, and learn from post-battle feedback.

| Feature                | Purpose                                                 |
| ---------------------- | ------------------------------------------------------- |
| ⚔️ Real-Time Battles | Solve the same problem head-to-head in a timed room     |
| 🔄 Live Code Sync      | Synchronize code updates between connected users        |
| 🤖 AI Socratic Coach   | Contextual hints that guide rather than give answers    |
| 👁️ Spectator Mode    | Watch supported live battles (read-only)                |
| 🏆 ELO Leaderboard     | Skill-based ranking and matchmaking                     |
| 🚀 Code Execution      | Evaluate submissions in an isolated sandbox (Judge0 CE) |
| 📊 Analytics           | Understand your progress over time                      |

---

## 🚦 Project Status

This project is **under active development**. The architecture below describes the target design; not every part is finished.

| Area                                                                   | Status                                                                      |
| ---------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| Auth: `POST /register`, `POST /login`, `GET /me`, JWT middleware | ✅ Implemented                                                              |
| Frontend auth flow (Redux thunks, Axios, protected routes)             | ✅ Implemented                                                              |
| Token refresh (`/refresh-token`)                                     | ⚠️ Client handling exists, **backend endpoint not yet implemented** |
| OAuth (GitHub / Google)                                                | 🔜 Planned                                                                  |
| Battles, matchmaking, execution, leaderboard, AI coach, tournaments    | 🚧 In progress / planned                                                    |

See [`TODO.md`](./TODO.md) for the working task list. Please update the table above as features land.

---

## 📁 Repository Structure

```text
collabArena/
├── backend/             # API gateway, microservices, shared middleware
├── client/              # React frontend (Vite)
├── Concept_learn.md     # Concept notes
├── TODO.md              # Task tracking
├── client-design.txt    # Frontend design notes
├── new_learning.txt     # Learning notes
└── README.md
```

---

## 🏛️ Architecture

The platform follows a microservice design behind a single API gateway. This is the logical architecture; confirm each service's status in the table above.

```mermaid
flowchart TB
    U["Players / Spectators / Admins"]

    subgraph CLIENT["Frontend (React 18)"]
        UI["React Application"]
        STATE["Redux Toolkit + React Query"]
        SOCKET["Socket.IO Client"]
    end

    subgraph EDGE["API Gateway :5000"]
        GW["Routing"]
        RL["Rate Limiting"]
        SEC["CORS + Helmet"]
    end

    subgraph SERVICES["Microservices"]
        AUTH["Auth :5001"]
        USER["User :5002"]
        BATTLE["Battle :5003"]
        EXEC["Execution :5004"]
        LEADER["Leaderboard :5005"]
        AI["AI Coach :5006"]
        PROBLEM["Problems :5007"]
        MATCH["Matchmaking :5008"]
        TOURN["Tournament :5009"]
        NOTIFY["Notification :5010"]
    end

    subgraph DATA["Data and Infrastructure"]
        MONGO[("MongoDB")]
        REDIS[("Redis")]
        QUEUE["BullMQ Jobs"]
        SANDBOX["Judge0 CE Sandbox"]
    end

    U --> UI
    UI --> STATE
    UI --> SOCKET
    STATE --> GW
    SOCKET --> BATTLE

    GW --> RL --> SEC
    SEC --> AUTH
    SEC --> USER
    SEC --> BATTLE
    SEC --> EXEC
    SEC --> LEADER
    SEC --> AI
    SEC --> PROBLEM
    SEC --> MATCH
    SEC --> TOURN
    SEC --> NOTIFY

    AUTH --> MONGO
    USER --> MONGO
    BATTLE --> MONGO
    BATTLE --> REDIS
    PROBLEM --> MONGO
    TOURN --> MONGO
    MATCH --> REDIS
    LEADER --> REDIS
    AI --> QUEUE
    EXEC --> SANDBOX
```

### Service responsibilities

| Service      | Port | Responsibility                                  |
| ------------ | ---- | ----------------------------------------------- |
| API Gateway  | 5000 | Routing, rate limiting, CORS, security headers  |
| Auth         | 5001 | Registration, login, JWT issuing and validation |
| User         | 5002 | Profiles, stats, battle history                 |
| Battle       | 5003 | Battle rooms and real-time events (WebSocket)   |
| Execution    | 5004 | Submission orchestration via Judge0 CE          |
| Leaderboard  | 5005 | ELO rankings (Redis sorted sets)                |
| AI Coach     | 5006 | Hints, explanations, post-battle feedback       |
| Problems     | 5007 | Problems and test cases                         |
| Matchmaking  | 5008 | ELO-based opponent matching                     |
| Tournament   | 5009 | Tournaments and brackets                        |
| Notification | 5010 | User notifications and events                   |

---

## 🔄 Real-Time Battle Lifecycle

1. Players join the matchmaking queue.
2. Matchmaking pairs players with similar ELO (±100 threshold).
3. A battle room is created.
4. Players (and spectators) connect to the room over Socket.IO.
5. Code updates are synchronized through Redis Pub/Sub.
6. Players submit solutions.
7. The execution service runs them in Judge0 CE.
8. Results are returned, the winner is determined, and ELO is updated.

```mermaid
sequenceDiagram
    autonumber
    actor A as Player A
    actor B as Player B
    actor S as Spectator
    participant M as Matchmaking
    participant WS as Battle Service
    participant R as Redis Pub/Sub
    participant E as Execution Service
    participant J as Judge0 CE
    participant DB as MongoDB

    A->>M: join_queue
    B->>M: join_queue
    M->>M: Find compatible opponent
    M-->>A: match_found
    M-->>B: match_found

    A->>WS: Join room
    B->>WS: Join room
    S->>WS: Watch room (read-only)

    loop During battle
        A->>WS: code_change
        WS->>R: Publish room update
        R-->>WS: Broadcast to subscribers
        WS-->>B: opponent_code
        WS-->>S: spectator_code
    end

    A->>WS: submit_solution
    WS->>E: Run submission
    E->>J: Create submission
    J-->>E: Result (tests passed, time, memory)
    E-->>WS: Execution result
    WS-->>A: submission_result
    WS-->>B: opponent_submitted
    WS->>DB: Save battle result
    WS->>R: Update ELO in leaderboard
```

---

## 🤖 AI-Assisted Learning

The AI Coach is designed to help developers understand problems rather than just reveal answers: contextual hints, algorithm explanations, complexity analysis, alternative approaches, and post-submission feedback.

```mermaid
flowchart LR
    A["Developer hits a problem"] --> B["AI receives problem context"]
    B --> C["Targeted hint"]
    C --> D["Developer attempts solution"]
    D --> E["Review and feedback"]
    E --> F["Developer learns and iterates"]
```

AI feedback supports learning; it does not replace validating code against test cases.

---

## 🗄️ Data Architecture

**MongoDB** (persistent): users and sessions, profiles and stats, problems and test cases, battles and results, tournaments.

**Redis** (fast operational data): caching, matchmaking queue (sorted sets), battle Pub/Sub, leaderboard (sorted sets), rate-limit counters, and BullMQ job queues.

Redis is not a replacement for durable storage; persistent records live in MongoDB.

---

## 🔐 Security

| Area           | Control                                          |
| -------------- | ------------------------------------------------ |
| Passwords      | bcrypt hashing                                   |
| Authentication | JWT (7-day expiry) verified by shared middleware |
| HTTP           | Helmet secure headers                            |
| API            | Rate limiting, input validation, CORS allowlist  |
| Secrets        | Environment variables, never committed           |
| Code execution | Judge0 CE in isolated Docker containers          |

Sandbox goals for execution: CPU and memory limits, timeouts, no network access, restricted filesystem and syscalls, non-root execution, cleanup after each run. These must be configured and tested in the real Judge0 deployment before running untrusted code in production.

---

## 🔑 Authentication Flow

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant UI as React + Redux
    participant AX as Axios Client
    participant GW as API Gateway
    participant AUTH as Auth Service
    participant DB as MongoDB

    User->>UI: Submit login / register form
    UI->>UI: useAuth() dispatches loginUser / registerUser
    UI->>AX: authApi.login() / register()
    AX->>GW: POST /api/auth/login or /register
    GW->>AUTH: Proxy request
    AUTH->>AUTH: Validate payload
    AUTH->>DB: Find or create user
    DB-->>AUTH: User record
    AUTH->>AUTH: Compare / hash password (bcrypt)
    AUTH->>AUTH: Sign JWT (7d)
    AUTH-->>GW: { token, user }
    GW-->>AX: Response
    AX-->>UI: Update Redux state and localStorage
    UI-->>User: Navigate to onboarding / dashboard
```

**Current behaviour**

- The gateway maps `/api/auth/*` to `backend/services/auth-service`.
- The auth service implements `POST /register`, `POST /login`, and `GET /me`.
- `backend/shared/middleware.js` verifies the JWT on protected routes (`Authorization: Bearer <token>`).
- The client stores `accessToken` and `user` in `localStorage`.
- The client Axios instance has token-refresh handling, but the auth service does **not** yet expose `/refresh-token`.

**Checklist**

- [X] Registration and login
- [X] Password hashing
- [X] JWT verification middleware
- [X] Protected frontend routes
- [ ] Refresh-token endpoint
- [ ] Role-based authorization
- [ ] Logout and session invalidation
- [ ] OAuth (GitHub / Google)

---

## 🧩 Frontend Architecture

The frontend is feature-based so modules can be developed independently. Representative layout:

```text
client/
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── app/
    │   ├── router/        # AppRouter, PrivateRoute, PublicRoute, RoleBasedRoute
    │   ├── providers/     # Redux, Query, Socket, Theme, Notification
    │   ├── store/         # Redux Toolkit store
    │   └── config/        # env, endpoints, constants, feature flags
    ├── features/
    │   ├── auth/
    │   ├── battle/
    │   ├── problems/
    │   ├── code-execution/
    │   ├── ai-coach/
    │   ├── hybrid-analysis/
    │   ├── spectators/
    │   ├── leaderboard/
    │   ├── profile/
    │   ├── dashboard/
    │   ├── notifications/
    │   ├── tournaments/
    │   ├── anti-cheat/
    │   ├── cognitive-fingerprint/
    │   └── analytics/
    ├── shared/            # components, hooks, services (axios, socket), utils, constants
    ├── layouts/           # Main, Auth, Dashboard, Arena
    └── pages/             # Home, NotFound, ServerError
```

Some feature folders are planned and may not be populated yet.

---

## ⚙️ Technology Stack

| Layer        | Technology              | Why                                              |
| ------------ | ----------------------- | ------------------------------------------------ |
| Frontend     | React 18 + Vite         | Component-based UI for real-time apps            |
| Styling      | Tailwind CSS            | Utility-first, easy dark mode                    |
| State        | Redux Toolkit           | Predictable state, WebSocket-friendly middleware |
| Server state | React Query             | Data fetching and caching                        |
| HTTP         | Axios                   | API client with interceptors                     |
| Editor       | Monaco Editor           | VS Code engine, multi-language support           |
| Real-time    | Socket.IO               | Rooms, auto-reconnect, long-poll fallback        |
| Backend      | Node.js + Express       | Service runtime and routing                      |
| Database     | MongoDB                 | Flexible schema for battle data                  |
| Cache        | Redis                   | Sorted sets, Pub/Sub, rate limiting              |
| Queue        | BullMQ                  | Background AI-analysis jobs                      |
| Execution    | Judge0 CE               | Open source, Docker-isolated, many languages     |
| Containers   | Docker / Docker Compose | Local dev and deployment                         |

---

## 📈 Scalability Strategy

Start simple and scale based on measurements.

| Stage                      | Focus                                                   |
| -------------------------- | ------------------------------------------------------- |
| Development                | Correctness, testing, modular code                      |
| Production MVP             | Monitoring, backups, security, reliability              |
| Horizontal scaling         | Load balancing, stateless services, Redis strategy      |
| Distributed infrastructure | Multi-region, orchestration (Kubernetes), observability |

Docker Compose is used for local development and small deployments, with Kubernetes as the longer-term target.

**Metrics to measure before claiming capacity:** concurrent users and WebSocket connections, requests per second, p95/p99 latency, database and Redis latency, execution queue depth, execution failure rate, CPU and memory use.

> No capacity or cost figures (for example "100,000 users") are claimed here until backed by load-test results.

---

## 🧪 Testing and Quality

| Type        | Validates                                      |
| ----------- | ---------------------------------------------- |
| Unit        | Business logic and utilities                   |
| Integration | API and database interactions                  |
| Auth        | Login, registration, authorization             |
| WebSocket   | Room membership and event delivery             |
| Execution   | Valid, invalid, and resource-heavy submissions |
| Load        | Concurrent users and connection stability      |

Run only the scripts defined in each package's `package.json`:

```bash
npm run lint
npm test
npm run build
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js (LTS recommended) and npm
- Git
- MongoDB (local or Atlas)
- Redis
- Docker (for Judge0 CE and local infrastructure)

### 1. Clone

```bash
git clone https://github.com/Himanshu0523/collabArena.git
cd collabArena
```

### 2. Install dependencies

```bash
# Frontend
cd client
npm install

# Backend: repeat for the gateway and each service you want to run
cd ../backend
# e.g. cd services/auth-service && npm install
```

### 3. Configure environment variables

Copy each package's example env file (if present) and fill in real values:

```env
NODE_ENV=development
PORT=5000

MONGODB_URI=your_mongodb_connection_string
REDIS_URL=your_redis_connection_string

JWT_SECRET=your_secure_random_secret
CLIENT_URL=http://localhost:5173
```

Variable names must match what each service actually reads. **Never commit real credentials.**

### 4. Run

Start the gateway and the services you need, then the frontend:

```bash
npm run dev
```

Use this only in packages that define a `dev` script.

---

## 🌱 Roadmap

- [X] Auth service (register, login, `/me`) and frontend auth flow
- [ ] Refresh-token endpoint
- [ ] Battle rooms and reliable reconnection
- [ ] ELO matchmaking
- [ ] Judge0 execution integration and sandbox hardening
- [ ] AI coach workflows
- [ ] Leaderboard and tournaments
- [ ] Test coverage and CI
- [ ] Health checks and observability
- [ ] Load testing and deployment automation

---

## 🤝 Contributing

Contributions, bug reports, and ideas are welcome.

1. Fork the repository.
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Make your changes and run the available checks.
4. Commit: `git commit -m "feat: describe your change"`
5. Push and open a pull request.

Please don't commit `.env` files, build output, or `node_modules`.

---

## 📄 License

Released under the MIT License. See [`LICENSE`](./LICENSE).

---

## 👨‍💻 Author

**Himanshu Satpute** · [@Himanshu0523](https://github.com/Himanshu0523)

---

<p align="center">
  <b>⚔️ CodeCollab Arena</b><br />
  <i>Build. Battle. Improve.</i>
</p>
