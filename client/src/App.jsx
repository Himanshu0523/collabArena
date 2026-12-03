// src/App.jsx

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { BrowserRouter } from "react-router-dom";

import AppRouter from "@/app/router/AppRouter";

import ReduxProvider from "@/app/providers/ReduxProvider";
import QueryProvider from "@/app/providers/QueryProvider";
import ThemeProvider from "@/app/providers/ThemeProvider";
import NotificationProvider from "@/app/providers/NotificationProvider";

import ErrorBoundary from "@/shared/components/ErrorBoundary/ErrorBoundary";
import { ToastProvider } from "@/shared/components/Toast/ToastContext";
import { PageLoader } from "@/shared/components/Spinner/Spinner";

import { getCurrentUser } from "@/features/auth/store/authSlice";

function AppContent() {
  const dispatch = useDispatch();

  const { token, isLoading } = useSelector(
    (state) => state.auth
  );

  useEffect(() => {
    if (token) {
      dispatch(getCurrentUser());
    }
  }, [dispatch, token]);

  if (isLoading) {
    return <PageLoader />;
  }

  return (
    <BrowserRouter>
      <AppRouter />
    </BrowserRouter>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <ReduxProvider>
        <QueryProvider>
          <ThemeProvider>
            <NotificationProvider>
              <ToastProvider>
                <AppContent />
              </ToastProvider>
            </NotificationProvider>
          </ThemeProvider>
        </QueryProvider>
      </ReduxProvider>
    </ErrorBoundary>
  );
}