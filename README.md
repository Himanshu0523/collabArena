```markdown
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=800&size=40&duration=3000&pause=1000&color=3B82F6&center=true&vCenter=true&width=800&lines=⚔️+CODECOLLAB+ARENA;WHERE+CODE+MEETS+COMBAT;BUILD+%C2%B7+BATTLE+%C2%B7+CONQUER" />
    <source media="(prefers-color-scheme: light)" srcset="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=800&size=40&duration=3000&pause=1000&color=1D4ED8&center=true&vCenter=true&width=800&lines=⚔️+CODECOLLAB+ARENA;WHERE+CODE+MEETS+COMBAT;BUILD+%C2%B7+BATTLE+%C2%B7+CONQUER" />
    <img alt="CodeCollab Arena" src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=800&size=40&duration=3000&pause=1000&color=3B82F6&center=true&vCenter=true&width=800&lines=⚔️+CODECOLLAB+ARENA;WHERE+CODE+MEETS+COMBAT;BUILD+%C2%B7+BATTLE+%C2%B7+CONQUER" />
  </picture>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Architecture-Microservices-3B82F6?style=for-the-badge&logo=microgen&logoColor=white" />
  <img src="https://img.shields.io/badge/Real--time-WebSocket-10B981?style=for-the-badge&logo=socket.io&logoColor=white" />
  <img src="https://img.shields.io/badge/AI-Powered-8B5CF6?style=for-the-badge&logo=openai&logoColor=white" />
  <img src="https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge" />
</p>

<p align="center">
  <a href="https://github.com/yourusername/codecollab-arena/stargazers">
    <img src="https://img.shields.io/github/stars/yourusername/codecollab-arena?style=social" alt="GitHub stars" />
  </a>
  <a href="https://github.com/yourusername/codecollab-arena/network/members">
    <img src="https://img.shields.io/github/forks/yourusername/codecollab-arena?style=social" alt="GitHub forks" />
  </a>
  <a href="https://github.com/yourusername/codecollab-arena/issues">
    <img src="https://img.shields.io/github/issues/yourusername/codecollab-arena?style=social" alt="GitHub issues" />
  </a>
</p>

<br />

<div align="center">
  <table>
    <tr>
      <td align="center">
        <img src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Objects/Gem%20Stone.png" width="60" />
        <br /><strong>Real-time Battles</strong>
      </td>
      <td align="center">
        <img src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Objects/Brain.png" width="60" />
        <br /><strong>AI Socratic Coach</strong>
      </td>
      <td align="center">
        <img src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Objects/Magnifying%20Glass%20Tilted%20Left.png" width="60" />
        <br /><strong>Spectator Mode</strong>
      </td>
      <td align="center">
        <img src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Objects/Chart%20Increasing.png" width="60" />
        <br /><strong>ELO Ranking</strong>
      </td>
      <td align="center">
        <img src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Objects/Locked%20with%20Key.png" width="60" />
        <br /><strong>Secure Sandbox</strong>
      </td>
    </tr>
  </table>
</div>

---

## 🎯 The Vision

<p align="center">
  <b>CodeCollab Arena</b> is not another coding platform.<br />
  It's a <b>real-time competitive programming colosseum</b> where developers battle, learn from AI, and build their coding legacy.
</p>

```mermaid
mindmap
  root((CodeCollab Arena))
    Real-time Battles
      Live Code Sync
      WebSocket Rooms
      ELO Matchmaking
    AI Intelligence
      Socratic Coach
      Hybrid Solution Generator
      Cognitive Fingerprint
    Community
      Spectator Mode
      Global Leaderboard
      Tournaments
    Infrastructure
      11 Microservices
      Docker Containers
      Horizontal Scaling
```

---

## 📐 The Grand Architecture

> **Click on any diagram to zoom in. Every component is designed for infinite horizontal scaling.**

### 🏛️ System Architecture — The Big Picture

This is the entire battlefield, from the user's browser down to the deepest database shard.

```mermaid
graph TB
    subgraph ClientLayer["🌐 Client Layer"]
        direction LR
        Browser1["🖥️ Player A<br/>Browser"]
        Browser2["🖥️ Player B<br/>Browser"]
        Browser3["👁️ Spectator<br/>Browser"]
        BrowserN["🛡️ Admin<br/>Browser"]
    end

    subgraph CDN["☁️ CloudFlare CDN"]
        StaticAssets["Static Assets<br/>DDoS Protection"]
    end

    subgraph FrontendLayer["🎨 Frontend Layer - React 18"]
        direction TB
        subgraph Providers["Provider Ecosystem"]
            ReduxProvider["🔴 Redux<br/>Store"]
            QueryProvider["🟠 React<br/>Query"]
            SocketProvider["🟢 Socket.io<br/>Client"]
            ThemeProvider["🔵 Theme<br/>Context"]
            NotifProvider["🟣 Notification<br/>System"]
        end
        subgraph Features["16 Feature Modules"]
            AuthMod["🔐 Auth"]
            BattleMod["⚔️ Battle"]
            ProblemMod["📚 Problems"]
            AIMod["🤖 AI Coach"]
            LeaderMod["🏆 Leaderboard"]
        end
    end

    subgraph GatewayLayer["🚪 API Gateway Layer"]
        Gateway["API Gateway<br/>Port 5000"]
        RateLimit["Rate Limiter"]
        CorsProtect["CORS Protection"]
        HelmetSec["Helmet Security"]
    end

    subgraph ServiceLayer["⚙️ Microservice Mesh"]
        direction LR
        AuthSvc["🔐 Auth<br/>:5001"]
        UserSvc["👤 User<br/>:5002"]
        BattleSvc["⚔️ Battle<br/>:5003<br/>WebSocket"]
        ExecSvc["🚀 Execution<br/>:5004"]
        LeaderSvc["🏆 Leaderboard<br/>:5005"]
        AISvc["🤖 AI Coach<br/>:5006"]
        ProblemSvc["📚 Problems<br/>:5007"]
        MatchSvc["🎯 Matchmaking<br/>:5008"]
        TournSvc["🏟️ Tournament<br/>:5009"]
        NotifSvc["📢 Notification<br/>:5010<br/>WebSocket"]
    end

    subgraph DataLayer["💾 Data Persistence Layer"]
        direction TB
        subgraph MongoCluster["MongoDB Cluster"]
            AuthDB["auth-db"]
            UserDB["users-db"]
            BattleDB["battles-db"]
            ProblemDB["problems-db"]
        end
        subgraph RedisCluster["Redis Cluster"]
            CacheLayer["Cache Layer"]
            PubSub["Pub/Sub"]
            LeaderboardSet["Leaderboard<br/>Sorted Sets"]
            JobQueue["Job Queue<br/>BullMQ"]
        end
        subgraph Sandbox["🐳 Judge0 CE Sandbox"]
            DockerContainer["Isolated Container<br/>CPU: 5s | Mem: 256MB"]
        end
    end

    Browser1 & Browser2 & Browser3 & BrowserN --> CDN
    CDN --> FrontendLayer
    FrontendLayer <--> GatewayLayer
    GatewayLayer --> ServiceLayer
    ServiceLayer --> DataLayer
```

---

### 🔄 The Real-Time Heartbeat

This is where the magic happens. Watch how code flows between players in milliseconds.

```mermaid
sequenceDiagram
    autonumber
    actor PlayerA as 🎮 Player A
    participant BattleWS as ⚔️ Battle Service<br/>(WebSocket :5003)
    participant Redis as ⚡ Redis<br/>Pub/Sub
    participant Judge0 as 🐳 Judge0 CE<br/>Sandbox
    participant MongoDB as 💾 MongoDB
    actor PlayerB as 🎮 Player B
    actor Spectator as 👁️ Spectator

    Note over PlayerA,PlayerB: 🔍 Match Found! Battle Room "room_xyz" Created

    PlayerA->>BattleWS: Join Room "room_xyz"
    PlayerB->>BattleWS: Join Room "room_xyz"
    Spectator->>BattleWS: Watch Room "room_xyz" (Read-Only)

    Note over PlayerA,PlayerB: ⏱️ Battle Starts! Timer: 30:00

    loop Live Code Sync
        PlayerA->>BattleWS: `code_change` event
        BattleWS->>Redis: Publish "room_xyz:code_update"
        Redis->>BattleWS: Broadcast to subscribers
        BattleWS->>PlayerB: `opponent_code` event
        BattleWS->>Spectator: `spectator_code` event
    end

    PlayerA->>BattleWS: `submit_solution` event
    BattleWS->>Judge0: POST /submissions (code, language, testcases)
    Judge0->>Judge0: 🐳 Docker Container Executes
    Judge0-->>BattleWS: Result: {passed: 8/10, time: 0.23s}

    par Notify Players
        BattleWS->>PlayerA: `submission_result` event
        BattleWS->>PlayerB: `opponent_submitted` event
        BattleWS->>Spectator: `spectator_update` event
    and Store Result
        BattleWS->>MongoDB: Save Battle Round Result
    end

    Note over PlayerA,PlayerB: ⚡ Battle Ends! Winner Determined

    BattleWS->>Redis: ZADD leaderboard ELO_score
    BattleWS->>MongoDB: Save Final Battle Record
    BattleWS->>PlayerA: `battle_ended` (Win/Loss, ELO Change)
    BattleWS->>PlayerB: `battle_ended` (Win/Loss, ELO Change)
```

---

### 🗄️ Data Layer — Where Information Lives

```mermaid
graph TB
    subgraph DataPersistence["💾 Data Persistence Layer"]
        direction TB

        subgraph MongoDB["🍃 MongoDB Cluster - Permanent Storage"]
            AuthDocs["🔐 Auth DB<br/>━━━━━━━━━<br/>Users<br/>Refresh Tokens<br/>Sessions"]
            UserDocs["👤 Users DB<br/>━━━━━━━━━<br/>Profiles<br/>Stats<br/>Battle History"]
            BattleDocs["⚔️ Battles DB<br/>━━━━━━━━━<br/>Active Battles<br/>Results<br/>Chat Messages"]
            ProblemDocs["📚 Problems DB<br/>━━━━━━━━━<br/>Problems<br/>Test Cases<br/>Official Solutions"]
            TournDocs["🏟️ Tournaments DB<br/>━━━━━━━━━<br/>Events<br/>Brackets<br/>Results"]
        end

        subgraph Redis["⚡ Redis Cluster - Real-time Data"]
            CacheMem["💨 Cache Layer<br/>━━━━━━━━━<br/>User Sessions<br/>Problem Cache<br/>API Responses"]
            PubSubMem["📡 Pub/Sub<br/>━━━━━━━━━<br/>Battle Rooms<br/>Chat Channels<br/>Notifications"]
            LeaderMem["🏆 Leaderboard<br/>━━━━━━━━━<br/>ELO Scores<br/>Weekly Ranks<br/>Daily Ranks"]
            QueueMem["📨 Job Queue (BullMQ)<br/>━━━━━━━━━<br/>AI Analysis Jobs<br/>Email Tasks<br/>Batch Processing"]
            RateMem["🛡️ Rate Limiting<br/>━━━━━━━━━<br/>IP Throttling<br/>User Limits<br/>API Keys"]
        end

        subgraph Judge0["🐳 Judge0 CE - Code Execution Sandbox"]
            DockerBox["Docker Container<br/>━━━━━━━━━━━<br/>CPU Limit: 5s<br/>Memory Limit: 256MB<br/>Disk Limit: 10MB<br/>No Network Access<br/>No Fork/Exec<br/>seccomp Filters"]
        end
    end

    MongoDB -.->|Async Backup| Redis
```

---

### 🔒 Security Fortress — 4 Layers of Defense

```mermaid
graph LR
    subgraph Layer1["🛡️ Layer 1: Network Perimeter"]
        HTTPS["🔒 HTTPS/TLS<br/>Encryption"]
        CloudFlare["☁️ CloudFlare<br/>DDoS Shield"]
        RateLimit["⏱️ Rate Limiting<br/>100 req/min"]
        CORS["🚫 CORS<br/>Whitelist Only"]
    end

    subgraph Layer2["🛡️ Layer 2: Application Shield"]
        JWT["🔑 JWT Validation<br/>Every Request"]
        Helmet["⛑️ Helmet.js<br/>Secure Headers"]
        InputSan["🧹 Input Sanitization<br/>XSS Protection"]
        CSP["📜 Content Security<br/>Policy"]
    end

    subgraph Layer3["🛡️ Layer 3: Code Execution Vault"]
        Isolation["🐳 Docker<br/>Container Isolation"]
        Cgroups["📊 cgroups v2<br/>Resource Limits"]
        Seccomp["🔐 seccomp<br/>Syscall Filters"]
        NoNetwork["🚫 No Network<br/>Access"]
    end

    subgraph Layer4["🛡️ Layer 4: Authentication Fort"]
        Bcrypt["🧂 bcrypt<br/>12 Rounds"]
        OAuth["🔗 OAuth2<br/>GitHub/Google"]
        Session["📋 Session<br/>Management"]
        Refresh["🔄 Token<br/>Refresh"]
    end

    Layer1 --> Layer2 --> Layer3 --> Layer4
```

---

## 🏗️ Frontend Component Architecture — Feature-Based Design

This is how we organize 16 independent features that teams can work on simultaneously without conflicts.

```
src/
├── main.jsx                           # 🚀 Entry Point
│
├── App.jsx                            # 🧬 Root Component
│   ├── <ErrorBoundary />              #    Catches render errors gracefully
│   ├── <ReduxProvider />              #    Global state management
│   ├── <QueryProvider />              #    Server state & caching
│   ├── <SocketProvider />             #    Real-time WebSocket context
│   ├── <ThemeProvider />              #    Dark/Light/System theme
│   ├── <NotificationProvider />       #    Toast & alert system
│   └── <AppRouter />                  #    Route definitions
│
├── app/
│   ├── router/
│   │   ├── AppRouter.jsx              # 🧭 Main route configuration
│   │   ├── PrivateRoute.jsx           #    Auth guard wrapper
│   │   ├── PublicRoute.jsx            #    Guest-only guard
│   │   └── RoleBasedRoute.jsx         #    Admin/Moderator routes
│   │
│   ├── providers/                     # 🎭 Global Context Providers
│   │   ├── ReduxProvider.jsx
│   │   ├── QueryProvider.jsx
│   │   ├── SocketProvider.jsx
│   │   ├── ThemeProvider.jsx
│   │   └── NotificationProvider.jsx
│   │
│   ├── store/                         # 🧠 Redux Toolkit Store
│   │   ├── index.js                   #    Store configuration
│   │   └── rootReducer.js             #    Combined feature reducers
│   │
│   └── config/
│       ├── env.js                     #    Environment variables
│       ├── endpoints.js               #    All API endpoints
│       ├── constants.js               #    App-wide constants
│       └── featureFlags.js            #    Feature toggle system
│
├── features/                          # 📦 Feature Modules (16 Total)
│   │
│   ├── auth/                          # 🔐 Authentication
│   │   ├── api/auth.api.js
│   │   ├── components/LoginForm.jsx
│   │   ├── components/OAuthButtons.jsx
│   │   ├── hooks/useAuth.js
│   │   ├── pages/LoginPage.jsx
│   │   └── store/authSlice.js
│   │
│   ├── battle/                        # ⚔️ Battle Arena
│   │   ├── api/battle.api.js
│   │   ├── api/matchmaking.api.js
│   │   ├── components/
│   │   │   ├── arena/
│   │   │   │   ├── CodeEditor.jsx     #    Monaco Editor wrapper
│   │   │   │   ├── ProblemPanel.jsx   #    Problem description
│   │   │   │   ├── Timer.jsx          #    Battle countdown
│   │   │   │   ├── Chat.jsx           #    In-battle chat
│   │   │   │   └── OpponentPreview.jsx#    Live opponent code view
│   │   │   ├── lobby/
│   │   │   │   ├── QuickMatch.jsx
│   │   │   │   ├── ChallengePlayer.jsx
│   │   │   │   └── PracticeMode.jsx
│   │   │   └── results/
│   │   │       ├── BattleStats.jsx
│   │   │       ├── ELOChange.jsx
│   │   │       └── RematchButton.jsx
│   │   ├── hooks/
│   │   │   ├── useBattle.js
│   │   │   ├── useMatchmaking.js
│   │   │   └── useTimer.js
│   │   ├── pages/
│   │   │   ├── ArenaPage.jsx
│   │   │   ├── WaitingPage.jsx
│   │   │   └── ResultsPage.jsx
│   │   ├── store/battleSlice.js
│   │   └── websocket/
│   │       ├── battleSocket.js
│   │       └── matchSocket.js
│   │
│   ├── problems/                      # 📚 Problem Library
│   ├── code-execution/                # 🚀 Code Playground
│   ├── ai-coach/                      # 🤖 AI Socratic Coach
│   ├── hybrid-analysis/               # 🔬 Post-Battle Analysis
│   ├── spectators/                    # 👁️ Live Spectator Mode
│   ├── leaderboard/                   # 🏆 Global Rankings
│   ├── profile/                       # 👤 User Profiles
│   ├── dashboard/                     # 📊 User Dashboard
│   ├── notifications/                 # 🔔 Alert System
│   ├── tournaments/                   # 🏟️ Tournament System
│   ├── anti-cheat/                    # 🛡️ Fair Play System
│   ├── cognitive-fingerprint/         # 🧠 Coding Pattern Tracker
│   └── analytics/                     # 📈 Stats & Charts
│
├── shared/                            # 🔧 Shared Utilities
│   ├── components/                    #    Button, Input, Modal, Card
│   ├── hooks/                         #    useDebounce, useLocalStorage
│   ├── services/                      #    Axios instance, Socket client
│   ├── utils/                         #    cn(), formatters, validators
│   └── constants/                     #    Route paths, theme tokens
│
├── layouts/                           # 📐 Page Layouts
│   ├── MainLayout.jsx                 #    Public pages (Home, About)
│   ├── AuthLayout.jsx                 #    Auth pages (Login, Register)
│   ├── DashboardLayout.jsx            #    Dashboard sidebar layout
│   └── ArenaLayout.jsx                #    Full-screen battle layout
│
└── pages/                             # 🌍 Global Pages
    ├── HomePage.jsx
    ├── NotFoundPage.jsx
    └── ServerErrorPage.jsx
```

---

## 🔄 Authentication Flow — Frontend to Backend

### Auth pipeline summary

- Client auth pages (`LoginPage`, `RegisterPage`) submit credentials to `useAuth()`.
- `useAuth()` dispatches Redux async thunks: `loginUser` or `registerUser`.
- Thunks call `authApi.login()` / `authApi.register()`.
- `authApi` uses the shared axios instance (`client/src/shared/services/axios.js`).
- Axios sends requests to `/api/auth/*`; the API Gateway proxies these to the auth service.
- Auth service validates payload, queries MongoDB, hashes or compares passwords, and issues a JWT.
- Client stores `accessToken` and `user` in `localStorage` and updates Redux auth state.
- Protected backend requests use `Authorization: Bearer <token>` and JWT middleware verifies the token.

### Authentication sequence diagram

```mermaid
sequenceDiagram
    autonumber
    actor Browser as 🖥️ Browser
    participant React as React + Redux
    participant Axios as Axios HTTP client
    participant Gateway as 🚪 API Gateway
    participant Auth as 🔐 Auth Service
    participant MongoDB as 💾 MongoDB

    Browser->>React: User submits login/register form
    React->>React: useAuth() dispatches loginUser/registerUser
    React->>Axios: POST /api/auth/login or /api/auth/register
    Axios->>Axios: Add Authorization Bearer token if present
    Axios->>Gateway: Send request
    Gateway->>Auth: Proxy to /login or /register
    Auth->>Auth: Validate payload
    Auth->>MongoDB: Query user or create user document
    MongoDB-->>Auth: Return user data
    Auth->>Auth: Compare password or bcrypt hash password
    Auth->>Auth: Generate JWT token (expires 7d)
    Auth-->>Gateway: { token, user }
    Gateway-->>Axios: Forward response
    Axios-->>React: Update Redux + localStorage
    React->>Browser: Navigate to onboarding/dashboard
```

### Notes

- `client/src/features/auth/api/authApi.js` uses `BASE_URL = '/auth'`.
- The gateway maps `/api/auth/*` to `backend/services/auth-service`.
- `backend/services/auth-service/index.js` implements `POST /register`, `POST /login`, and `GET /me`.
- `backend/shared/middleware.js` verifies JWT for protected requests.
- Client-side axios includes token refresh handling, but the auth service currently does not expose `/refresh-token` in this repo.

### 2️⃣ Matchmaking & Battle Creation

```mermaid
sequenceDiagram
    autonumber
    actor PlayerA as 🎮 Player A (ELO: 1250)
    participant MatchWS as 🎯 Matchmaking<br/>WebSocket :5008
    participant Redis as ⚡ Redis<br/>Sorted Sets
    participant BattleSvc as ⚔️ Battle<br/>Service :5003
    actor PlayerB as 🎮 Player B (ELO: 1220)

    PlayerA->>MatchWS: join_queue (ELO: 1250)
    MatchWS->>Redis: ZADD matchmaking:queue 1250 "playerA"
    Note over Redis: Queue: [playerB(1220), playerA(1250)]

    PlayerB->>MatchWS: join_queue (ELO: 1220)
    MatchWS->>Redis: ZADD matchmaking:queue 1220 "playerB"

    loop Every 2 seconds
        MatchWS->>Redis: ZRANGEBYSCORE queue (1200-1300) LIMIT 2
        Redis-->>MatchWS: [playerB, playerA]
        Note over MatchWS: ELO Difference: 30 ✓<br/>Within ±100 threshold
    end

    MatchWS->>MatchWS: MATCH FOUND!
    MatchWS-->>PlayerA: match_found { opponent: "playerB", battleId: "battle_xyz" }
    MatchWS-->>PlayerB: match_found { opponent: "playerA", battleId: "battle_xyz" }

    MatchWS->>BattleSvc: Create Battle Room
    BattleSvc->>Redis: Create Room "battle:xyz"
    BattleSvc->>Redis: Pub/Sub Channel "battle:xyz:events"

    PlayerA->>BattleSvc: Connect to Battle WebSocket
    PlayerB->>BattleSvc: Connect to Battle WebSocket
    Note over PlayerA,PlayerB: ⚔️ Battle Begins!
```

### 3️⃣ Code Submission & Execution

```mermaid
sequenceDiagram
    autonumber
    actor PlayerA as 🎮 Player A
    participant BattleWS as ⚔️ Battle WebSocket
    participant ExecSvc as 🚀 Execution Service
    participant Judge0 as 🐳 Judge0 CE
    participant Docker as 🐳 Docker Container
    actor PlayerB as 🎮 Player B
    participant MongoDB as 💾 MongoDB

    PlayerA->>BattleWS: submit_solution { code, language, problemId }
    BattleWS->>BattleWS: Validate Submission

    par Broadcast to Room
        BattleWS-->>PlayerB: opponent_submitted
    and Execute Code
        BattleWS->>ExecSvc: POST /api/execution/run
        ExecSvc->>Judge0: POST /submissions
        Judge0->>Docker: Create Container
        Docker->>Docker: Compile & Run
        Note over Docker: CPU: 0.23s<br/>Memory: 45MB<br/>Time Limit: 5s
        Docker-->>Judge0: Output & Stats
        Judge0-->>ExecSvc: { passed: 8/10, time: 0.23s, memory: 45MB }
        ExecSvc-->>BattleWS: Execution Result
    end

    BattleWS->>MongoDB: Save Round Result

    par Notify Both Players
        BattleWS-->>PlayerA: your_result { passed: 8/10 }
        BattleWS-->>PlayerB: opponent_result { passed: 8/10 }
    end
```

---

## 📊 Technology Decision Matrix — Why We Chose What We Chose

| 🎯 Decision                      | 🔄 Options Considered                                | 🏆 Chosen                       | 💡 Rationale                                                                      |
| :------------------------------- | :--------------------------------------------------- | :------------------------------ | :-------------------------------------------------------------------------------- |
| **Frontend Framework**     | React • Vue • Angular • Svelte                    | **React 18**              | Largest ecosystem, Concurrent Mode, best for complex SPAs with real-time features |
| **State Management**       | Redux • Zustand • Jotai • Context API             | **Redux Toolkit**         | Predictable state, Redux DevTools, middleware for WebSocket integration           |
| **Styling Solution**       | CSS Modules • SCSS • Styled Components • Tailwind | **Tailwind CSS**          | Utility-first, zero runtime, easy dark mode, fastest prototyping                  |
| **Code Editor**            | Monaco • CodeMirror 6 • Ace Editor • Custom       | **Monaco Editor**         | VS Code engine, IntelliSense, 60+ language support, diff editor built-in          |
| **Real-time Protocol**     | Socket.io • Native WebSocket • SSE • WebRTC       | **Socket.io**             | Auto-reconnect, room support, fallback to long-polling, battle-tested             |
| **Code Execution**         | Custom Sandbox • Judge0 • Piston • Glot.io        | **Judge0 CE**             | Open-source, 60+ languages, Docker isolation, production-proven, free             |
| **Primary Database**       | MongoDB • PostgreSQL • MySQL • CockroachDB        | **MongoDB**               | Flexible schema for rapid iteration, great for document-based battle data         |
| **Cache & Real-time Data** | Redis • Memcached • Hazelcast • None              | **Redis**                 | Sorted Sets for leaderboards (O(log N)), Pub/Sub for real-time, BullMQ for jobs   |
| **Message Queue**          | RabbitMQ • Apache Kafka • BullMQ • AWS SQS        | **BullMQ (Redis)**        | Simple, Redis-backed, perfect for AI analysis jobs and batch processing           |
| **Authentication**         | Auth0 • Clerk • Firebase Auth • Custom JWT        | **Custom JWT + OAuth**    | Full control, no vendor lock-in, bcrypt hashing, refresh token rotation           |
| **Container Runtime**      | Docker • Podman • containerd • LXC                | **Docker**                | Industry standard, largest ecosystem, Docker Compose for local dev                |
| **Orchestration**          | K8s • Docker Swarm • Nomad • ECS                  | **Docker Compose → K8s** | Compose for MVP/small scale, K8s for production at scale                          |

---

## 📈 Scalability Architecture — From 100 to 100,000+ Users

```mermaid
graph TB
    subgraph Scale100["🏠 100 Users - Single Server MVP"]
        direction LR
        S1_App["App Server<br/>All Services"]
        S1_Mongo["MongoDB<br/>Standalone"]
        S1_Redis["Redis<br/>Standalone"]
    end

    subgraph Scale1000["🏢 1,000 Users - Replica Set"]
        direction LR
        S2_App1["App Server 1"]
        S2_App2["App Server 2"]
        S2_MongoP["MongoDB<br/>Primary"]
        S2_MongoR["MongoDB<br/>Replica"]
        S2_Redis1["Redis<br/>Sentinel"]
    end

    subgraph Scale10000["🏭 10,000 Users - Sharded Cluster"]
        direction LR
        S3_LB["Load Balancer"]
        S3_App1["App 1"]
        S3_App2["App 2"]
        S3_App3["App 3"]
        S3_MongoS["MongoDB<br/>Sharded"]
        S3_RedisC["Redis<br/>Cluster"]
    end

    subgraph Scale100000["🌐 100,000+ Users - Global Distribution"]
        direction LR
        S4_CDN["CDN"]
        S4_LB["Multi-Region LB"]
        S4_K8S["Kubernetes<br/>20+ Pods"]
        S4_MongoD["MongoDB Atlas<br/>Dedicated"]
        S4_RedisE["Redis Enterprise"]
    end

    Scale100 --> Scale1000 --> Scale10000 --> Scale100000
```

### Capacity Planning at a Glance

| 📊 Metric                       | 🏠 100 Users     | 🏢 1,000 Users        | 🏭 10,000 Users    | 🌐 100,000+ Users     |
| :------------------------------ | :--------------- | :-------------------- | :----------------- | :-------------------- |
| **API Instances**         | 1 (all services) | 2-3 per service       | 5-10 per service   | 20+ per service (K8s) |
| **MongoDB**               | Standalone       | Replica Set (3 nodes) | Sharded (3 shards) | Atlas Dedicated       |
| **Redis**                 | Standalone       | Sentinel (3 nodes)    | Cluster (6 nodes)  | Enterprise Cluster    |
| **Battle Capacity**       | 10 concurrent    | 100 concurrent        | 1,000 concurrent   | 10,000+ concurrent    |
| **WebSocket Connections** | 100              | 1,000                 | 10,000             | 100,000+              |
| **Judge0 Instances**      | 1                | 3                     | 10                 | 30+ (K8s auto-scale)  |
| **Monthly Cost**          | $0-20 | $50-100  | $200-500              | Custom/Enterprise  |                       |

---

## 🎯 Key Architecture Decisions — The "Why" Behind Every Choice

### 1. Why Microservices Instead of a Monolith?

<table>
<tr>
<td width="50%">

### 2. Why Redis for Leaderboards?

```
📊 Comparison: Redis Sorted Sets vs Alternatives

Redis ZADD/ZRANK/ZRANGE:  O(log N)  ← 1,000,000 ops/sec  ✅ CHOSEN
PostgreSQL with INDEX:    O(log N)  ← 10,000 ops/sec      ❌ Too slow
MongoDB with sort:        O(N log N)← 5,000 ops/sec       ❌ Even slower
In-Memory Array Sort:     O(N log N)← 100,000 ops/sec     ❌ No persistence

🏆 Redis Sorted Sets are the UNDISPUTED champion for real-time leaderboards.
   They're used by Twitter, Reddit, and every major gaming platform for a reason.
```

### 3. Why Judge0 CE for Code Execution?

```C++
🐳 Judge0 CE vs Building Custom Sandbox

Judge0 CE:
✅ Open-source & free (AGPL)
✅ Supports 60+ programming languages
✅ Docker-based isolation out of the box
✅ CPU time limit, memory limit, wall time limit
✅ REST API for easy integration
✅ Battle-tested by thousands of platforms
✅ Active community & regular updates
✅ We can contribute back to the project

Custom Sandbox:
❌ Months of development time
❌ Security vulnerabilities to discover
❌ Language support requires constant updates
❌ Resource limit implementation is complex
❌ We'd be reinventing the wheel
```

### 4. Why Feature-Based Frontend Architecture?

```
📁 Feature-Based Structure vs Layer-Based Structure

Feature-Based (OUR CHOICE):
✅ features/auth/api, components, hooks, store, pages (ALL TOGETHER)
✅ features/battle/api, components, hooks, store, pages (ALL TOGETHER)
✅ Self-contained modules → teams work in isolation
✅ Easy to add/remove features → delete the folder
✅ Code-splitting by feature → faster initial load
✅ Clear ownership → "Who owns the battle feature? That team."

Layer-Based (TRADITIONAL):
❌ components/ (ALL components mixed together)
❌ pages/ (ALL pages mixed together)
❌ hooks/ (ALL hooks mixed together)
❌ Teams step on each other's toes
❌ Hard to understand feature boundaries
❌ Deleting a feature requires hunting through 10 folders
```

---

## 🚀 Quick Start — Be Battling in 60 Seconds

```bash
# ┌─────────────────────────────────────────────────────────────┐
# │  🚀 ONE-COMMAND SETUP                                       │
# └─────────────────────────────────────────────────────────────┘

git clone https://github.com/yourusername/codecollab-arena.git
cd codecollab-arena
chmod +x setup.sh && ./setup.sh

# ┌─────────────────────────────────────────────────────────────┐
# │  🎯 THAT'S IT. Open your browser:                           │
# │                                                              │
# │  Frontend:    http://localhost:5173                          │
# │  Backend:     http://localhost:5000/health                   │
# │  Integration: http://localhost:5173/integration-test         │
# └─────────────────────────────────────────────────────────────┘
```

### What the Setup Script Does (Transparent & Educational)

```bash
#!/bin/bash
# This is exactly what ./setup.sh automates:

# 1. Start infrastructure (MongoDB, Redis, Judge0)
cd backend
docker-compose -f infrastructure/docker/docker-compose.yml up -d

# 2. Install all 11 microservice dependencies
npm install && npm run install:all

# 3. Seed the problem database with 20+ problems
npm run seed:problems

# 4. Start all microservices in development mode
npm run dev &

# 5. Install and start the React frontend
cd ../client
npm install && npm run dev
```

---

## 🎮 The User Journey — Every Path Visualized

```mermaid
journey
    title A New User's Journey Through CodeCollab Arena
    section Onboarding
      Visit Homepage: 1: User
      Register with GitHub: 2: User
      Complete Profile: 3: User
    section First Battle
      Enter Arena: 4: User
      Quick Match (ELO 1200): 5: System
      Wait for Opponent (15s): 6: User
      Battle Begins!: 7: User, Opponent
    section During Battle
      Read Problem: 8: User
      Write Code in Monaco: 9: User
      See Opponent's Code Live: 9: System
      Request AI Hint: 9: User
      Submit Solution: 10: User
      Pass 8/10 Tests: 10: System
      Opponent Submits (9/10): 10: Opponent
    section Post Battle
      See Results (Win!): 11: User
      ELO +25 (1225): 11: System
      View Hybrid Solution: 12: User
      View Cognitive Fingerprint: 12: User
```

---

## 💰 Cost to Run — From Free Tier to Enterprise

| 📈 Scale             | 👥 Users | 💰 Monthly         | 🏗️ Infrastructure                                                |
| :------------------- | :------- | :----------------- | :----------------------------------------------------------------- |
| **Hobbyist**   | 0-500    | **$0-20**    | 1 VPS (1GB RAM) • Free MongoDB Atlas • Free Redis Cloud          |
| **Growing**    | 500-5K   | **$50-100**  | 2 VPS (4GB RAM) • MongoDB Atlas M10 • Redis Cloud Pro            |
| **Scaling**    | 5K-50K   | **$200-500** | 5+ VPS with Load Balancer • MongoDB Atlas M30 • Redis Enterprise |
| **Enterprise** | 50K+     | **Custom**   | K8s Cluster • Dedicated DBs • Multi-Region CDN • 24/7 Support   |

---

## 🤝 Contribute — Join the Arena

```mermaid
gitGraph
    commit id: "main: stable"
    branch feature/ai-coach-improvements
    checkout feature/ai-coach-improvements
    commit id: "Add Socratic question templates"
    commit id: "Improve prompt engineering"
    checkout main
    merge feature/ai-coach-improvements tag: "v1.2.0"
    branch feature/team-battles
    checkout feature/team-battles
    commit id: "Add 2v2 battle mode"
    commit id: "Team ELO calculation"
    checkout main
    merge feature/team-battles tag: "v1.3.0"
```

### Perfect First Issues

| 🎯 Issue                         | 📚 Skill Level | ⏱️ Estimated Time | 💎 Impact |
| :------------------------------- | :------------- | :------------------ | :-------- |
| Add 5 new coding problems        | Beginner       | 2-3 hours           | High      |
| Create dark/light theme toggle   | Beginner       | 3-4 hours           | Medium    |
| Add syntax highlighting for Rust | Intermediate   | 1-2 hours           | Low       |
| Improve test coverage to 80%     | Intermediate   | 8-10 hours          | Critical  |
| Build user achievement badges    | Intermediate   | 5-6 hours           | High      |
| Add WebSocket reconnection UI    | Advanced       | 4-5 hours           | High      |
| Implement team battles (2v2)     | Advanced       | 20-30 hours         | Massive   |

---

## 🌟 Why CodeCollab Arena Exists

| Feature                             |      CodeCollab Arena      |   LeetCode   |  HackerRank  |  CodeSignal  |
| :---------------------------------- | :-------------------------: | :----------: | :----------: | :----------: |
| **Real-time Battles**         |      ✅ Live Code Sync      |      ❌      |      ❌      |      ❌      |
| **AI Socratic Coach**         |   ✅ Hints, Never Answers   |      ❌      |      ❌      |      ❌      |
| **Hybrid Solution Generator** | ✅ AI Merges Both Solutions |      ❌      |      ❌      |      ❌      |
| **Spectator Mode**            |    ✅ Watch Battles Live    |      ❌      |      ❌      |      ❌      |
| **Cognitive Fingerprint**     |  ✅ Track Your Coding DNA  |      ❌      |      ❌      |      ❌      |
| **Open Source**               |       ✅ MIT License       |      ❌      |      ❌      |      ❌      |
| **Self-Hostable**             |      ✅ $20/month VPS      |      ❌      |      ❌      |      ❌      |
| **Free Forever**              |     ✅ No Premium Tier     | ⚠️ Limited | ⚠️ Limited | ⚠️ Limited |

---

<br />
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=24&duration=3000&pause=1000&color=3B82F6&center=true&vCenter=true&width=600&lines=⚔️+The+Arena+Awaits+You;Build+Your+Legacy+%C2%B7+One+Battle+at+a+Time;Star+%E2%AD%90+%7C+Fork+%F0%9F%8D%B4+%7C+Battle+%F0%9F%A5%8A" />
    <source media="(prefers-color-scheme: light)" srcset="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=24&duration=3000&pause=1000&color=1D4ED8&center=true&vCenter=true&width=600&lines=⚔️+The+Arena+Awaits+You;Build+Your+Legacy+%C2%B7+One+Battle+at+a+Time;Star+%E2%AD%90+%7C+Fork+%F0%9F%8D%B4+%7C+Battle+%F0%9F%A5%8A" />
    <img alt="CTA" src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=24&duration=3000&pause=1000&color=3B82F6&center=true&vCenter=true&width=600&lines=⚔️+The+Arena+Awaits+You;Build+Your+Legacy+%C2%B7+One+Battle+at+a+Time;Star+%E2%AD%90+%7C+Fork+%F0%9F%8D%B4+%7C+Battle+%F0%9F%A5%8A" />
  </picture>
</p>

<p align="center">
  <a href="https://github.com/yourusername/codecollab-arena">
    <img src="https://img.shields.io/badge/⭐_Star_this_repo-FFD700?style=for-the-badge" alt="Star this repo" />
  </a>
  <a href="https://github.com/yourusername/codecollab-arena/fork">
    <img src="https://img.shields.io/badge/🔱_Fork_the_project-3B82F6?style=for-the-badge" alt="Fork the project" />
  </a>
  <a href="https://github.com/yourusername/codecollab-arena/issues/new">
    <img src="https://img.shields.io/badge/🐛_Report_a_bug-EF4444?style=for-the-badge" alt="Report a bug" />
  </a>
</p>

<br />
<p align="center">
  <sub>Made with ❤️ by the coding community, for the coding community.</sub>
</p>
```
#   c o l l a b A r e n a  
 #   c o l l a b A r e n a  
 