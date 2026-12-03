import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import PrivateRoute from './PrivateRoute';
import PublicRoute from './PublicRoute';
import MainLayout from '@/layouts/MainLayout';
import AuthLayout from '@/layouts/AuthLayout';
import DashboardLayout from '@/layouts/DashboardLayout';
import ArenaLayout from '@/layouts/ArenaLayout';
import Spinner from '@/shared/components/Spinner/Spinner';

// Lazy loaded pages
const HomePage = lazy(() => import('@/pages/HomePage'));
const LoginPage = lazy(() => import('@/features/auth/pages/LoginPage'));
const RegisterPage = lazy(() => import('@/features/auth/pages/RegisterPage'));
const ForgotPasswordPage = lazy(() => import("@/features/auth/pages/ForgotPasswordPage"));
const DashboardPage = lazy(() => import('@/features/dashboard/pages/DashboardPage'));
const ArenaLobbyPage = lazy(() => import('@/features/battle/pages/ArenaLobbyPage'));
const WaitingRoomPage = lazy(() => import('@/features/battle/pages/WaitingRoomPage'));
const BattleArenaPage = lazy(() => import('@/features/battle/pages/BattleArenaPage'));
const BattleResultsPage = lazy(() => import('@/features/battle/pages/BattleResultsPage'));
const PracticeModePage = lazy(() => import('@/features/battle/pages/PracticeModePage'));
const ProblemsListPage = lazy(() => import('@/features/problems/pages/ProblemsListPage'));
const ProblemDetailPage = lazy(() => import('@/features/problems/pages/ProblemDetailPage'));
const CodePlaygroundPage = lazy(() => import('@/features/code-execution/pages/CodePlaygroundPage'));
const LeaderboardPage = lazy(() => import('@/features/leaderboard/pages/LeaderboardPage'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'));

const Loading = () => (
  <div className="h-screen bg-gray-950 flex items-center justify-center">
    <Spinner size="lg" />
  </div>
);

export default function AppRouter() {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        {/* Public Routes */}
        <Route element={<PublicRoute />}>
          <Route element={<AuthLayout />}>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          </Route>
        </Route>

        {/* Home */}
        <Route path="/" element={<MainLayout />}>
          <Route index element={<HomePage />} />
        </Route>

        {/* Protected Routes */}
        <Route element={<PrivateRoute />}>
          {/* Dashboard */}
          <Route element={<DashboardLayout />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/arena" element={<ArenaLobbyPage />} />
            <Route path="/practice" element={<PracticeModePage />} />
            <Route path="/problems" element={<ProblemsListPage />} />
            <Route path="/problems/:id" element={<ProblemDetailPage />} />
            <Route path="/playground" element={<CodePlaygroundPage />} />
            <Route path="/leaderboard" element={<LeaderboardPage />} />
          </Route>

          {/* Arena (full screen) */}
          <Route element={<ArenaLayout />}>
            <Route path="/arena/waiting" element={<WaitingRoomPage />} />
            <Route path="/arena/:battleId" element={<BattleArenaPage />} />
            <Route path="/arena/:battleId/results" element={<BattleResultsPage />} />
          </Route>
        </Route>

        {/* 404 */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}