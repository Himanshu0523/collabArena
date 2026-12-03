// routes/routes.js
import { lazy } from 'react';

// Auth pages
const LoginPage = lazy(() => import('../features/auth/pages/LoginPage'));
const RegisterPage = lazy(() => import('../features/auth/pages/RegisterPage'));
const ForgotPasswordPage = lazy(() => import('../features/auth/pages/ForgotPasswordPage'));
const ResetPasswordPage = lazy(() => import('../features/auth/pages/ResetPasswordPage'));

// Core pages
const HomePage = lazy(() => import('../pages/HomePage'));
const Dashboard = lazy(() => import('../features/profile/pages/Dashboard'));
const NotFoundPage = lazy(() => import('../pages/NotFoundPage'));

// Battle feature pages
const ArenaLobbyPage = lazy(() => import('@/features/battle/pages/ArenaLobbyPage'));
const WaitingRoomPage = lazy(() => import('@/features/battle/pages/WaitingRoomPage'));
const BattleArenaPage = lazy(() => import('@/features/battle/pages/BattleArenaPage'));
const BattleResultsPage = lazy(() => import('@/features/battle/pages/BattleResultsPage'));
const PracticeModePage = lazy(() => import('@/features/battle/pages/PracticeModePage'));

// Additional pages (lazy load these when you create them)
const ProblemsPage = lazy(() => import('@/features/problems/pages/ProblemsPage'));
const ProblemDetailPage = lazy(() => import('@/features/problems/pages/ProblemDetailPage'));
const LeaderboardPage = lazy(() => import('@/features/leaderboard/pages/LeaderboardPage'));
const PlaygroundPage = lazy(() => import('@/features/playground/pages/PlaygroundPage'));
const ProfilePage = lazy(() => import('@/features/profile/pages/ProfilePage'));
const EditProfilePage = lazy(() => import('@/features/profile/pages/EditProfilePage'));
const SettingsPage = lazy(() => import('@/features/settings/pages/SettingsPage'));
const TournamentsPage = lazy(() => import('@/features/tournaments/pages/TournamentsPage'));
const TournamentDetailPage = lazy(() => import('@/features/tournaments/pages/TournamentDetailPage'));
const AIInsightsPage = lazy(() => import('@/features/ai/pages/AIInsightsPage'));
const CognitiveProfilePage = lazy(() => import('@/features/cognitive/pages/CognitiveProfilePage'));
const HybridAnalysisPage = lazy(() => import('@/features/hybrid/pages/HybridAnalysisPage'));
const SpectatorPage = lazy(() => import('@/features/battle/pages/SpectatorPage'));
const ReplayPage = lazy(() => import('@/features/battle/pages/ReplayPage'));
const ServerErrorPage = lazy(() => import('@/pages/ServerErrorPage'));
const BannedPage = lazy(() => import('@/pages/BannedPage'));

// Route constants for navigation
export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  FORGOT_PASSWORD: '/forgot-password',
  RESET_PASSWORD: '/reset-password',
  DASHBOARD: '/dashboard',
  ARENA: '/arena',
  ARENA_WAITING: '/arena/waiting',
  ARENA_BATTLE: (id) => `/arena/${id}`,
  ARENA_RESULTS: (id) => `/arena/${id}/results`,
  PRACTICE: '/practice',
  PROBLEMS: '/problems',
  PROBLEM_DETAIL: (id) => `/problems/${id}`,
  PLAYGROUND: '/playground',
  LEADERBOARD: '/leaderboard',
  PROFILE: (username) => `/profile/${username}`,
  EDIT_PROFILE: '/profile/edit',
  HYBRID_ANALYSIS: (id) => `/hybrid/${id}`,
  AI_INSIGHTS: '/ai-insights',
  COGNITIVE_PROFILE: '/fingerprint',
  SPECTATOR: (id) => `/spectate/${id}`,
  REPLAY: (id) => `/replay/${id}`,
  TOURNAMENTS: '/tournaments',
  TOURNAMENT_DETAIL: (id) => `/tournaments/${id}`,
  SETTINGS: '/settings',
  NOT_FOUND: '*',
  SERVER_ERROR: '/error',
  BANNED: '/banned'
};

// Route configuration for React Router
export const routes = [
  // Public routes
  {
    path: ROUTES.HOME,
    element: <HomePage />,
    public: true
  },
  {
    path: ROUTES.LOGIN,
    element: <LoginPage />,
    public: true,
    restricted: true // Redirect to dashboard if authenticated
  },
  {
    path: ROUTES.REGISTER,
    element: <RegisterPage />,
    public: true,
    restricted: true
  },
  {
    path: ROUTES.FORGOT_PASSWORD,
    element: <ForgotPasswordPage />,
    public: true,
    restricted: true
  },
  {
    path: ROUTES.RESET_PASSWORD,
    element: <ResetPasswordPage />,
    public: true,
    restricted: true
  },
  
  // Protected routes - Dashboard layout
  {
    path: ROUTES.DASHBOARD,
    element: <Dashboard />,
    auth: true,
    layout: 'dashboard'
  },
  {
    path: ROUTES.PROBLEMS,
    element: <ProblemsPage />,
    auth: true,
    layout: 'dashboard'
  },
  {
    path: ROUTES.PROBLEM_DETAIL(':problemId'),
    element: <ProblemDetailPage />,
    auth: true,
    layout: 'dashboard'
  },
  {
    path: ROUTES.LEADERBOARD,
    element: <LeaderboardPage />,
    auth: true,
    layout: 'dashboard'
  },
  {
    path: ROUTES.PLAYGROUND,
    element: <PlaygroundPage />,
    auth: true,
    layout: 'dashboard'
  },
  {
    path: ROUTES.PROFILE(':username'),
    element: <ProfilePage />,
    auth: true,
    layout: 'dashboard'
  },
  {
    path: ROUTES.EDIT_PROFILE,
    element: <EditProfilePage />,
    auth: true,
    layout: 'dashboard'
  },
  {
    path: ROUTES.SETTINGS,
    element: <SettingsPage />,
    auth: true,
    layout: 'dashboard'
  },
  {
    path: ROUTES.TOURNAMENTS,
    element: <TournamentsPage />,
    auth: true,
    layout: 'dashboard'
  },
  {
    path: ROUTES.TOURNAMENT_DETAIL(':tournamentId'),
    element: <TournamentDetailPage />,
    auth: true,
    layout: 'dashboard'
  },
  {
    path: ROUTES.AI_INSIGHTS,
    element: <AIInsightsPage />,
    auth: true,
    layout: 'dashboard'
  },
  {
    path: ROUTES.COGNITIVE_PROFILE,
    element: <CognitiveProfilePage />,
    auth: true,
    layout: 'dashboard'
  },
  
  // Battle routes - Arena layout (minimal/full-screen)
  {
    path: ROUTES.ARENA,
    element: <ArenaLobbyPage />,
    auth: true,
    layout: 'dashboard'
  },
  {
    path: ROUTES.ARENA_WAITING,
    element: <WaitingRoomPage />,
    auth: true,
    layout: 'arena'
  },
  {
    path: ROUTES.ARENA_BATTLE(':battleId'),
    element: <BattleArenaPage />,
    auth: true,
    layout: 'arena' // Full-screen, no navbar/footer
  },
  {
    path: ROUTES.ARENA_RESULTS(':battleId'),
    element: <BattleResultsPage />,
    auth: true,
    layout: 'arena'
  },
  {
    path: ROUTES.PRACTICE,
    element: <PracticeModePage />,
    auth: true,
    layout: 'arena'
  },
  {
    path: ROUTES.SPECTATOR(':battleId'),
    element: <SpectatorPage />,
    auth: true,
    layout: 'arena'
  },
  {
    path: ROUTES.REPLAY(':battleId'),
    element: <ReplayPage />,
    auth: true,
    layout: 'dashboard'
  },
  {
    path: ROUTES.HYBRID_ANALYSIS(':battleId'),
    element: <HybridAnalysisPage />,
    auth: true,
    layout: 'dashboard'
  },
  
  // Error/status pages
  {
    path: ROUTES.SERVER_ERROR,
    element: <ServerErrorPage />,
    public: true
  },
  {
    path: ROUTES.BANNED,
    element: <BannedPage />,
    public: true
  },
  
  // 404 - Must be last
  {
    path: ROUTES.NOT_FOUND,
    element: <NotFoundPage />,
    public: true
  }
];

// Helper function to get route by path
export const getRouteConfig = (path) => {
  return routes.find(route => route.path === path);
};

// Helper to check if a route requires authentication
export const isProtectedRoute = (path) => {
  const route = getRouteConfig(path);
  return route?.auth === true;
};