import {
  Navigate,
  Outlet,
} from "react-router-dom";

import { useSelector } from "react-redux";

export default function PublicRoute() {
  const {
    isAuthenticated,
    isLoading,
  } = useSelector(
    (state) => state.auth
  );

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-950">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-700 border-t-blue-500" />
      </div>
    );
  }

  if (isAuthenticated) {
    return (
      <Navigate
        to="/dashboard"
        replace
      />
    );
  }

  return <Outlet />;
}