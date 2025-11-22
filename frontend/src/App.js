import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { ThemeProvider } from "@mui/material/styles";
import { professionalTheme } from "./theme/professionalTheme";
import { CssBaseline, GlobalStyles } from "@mui/material";
import { QueryClient, QueryClientProvider } from "react-query";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Context
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { LanguageProvider } from "./contexts/LanguageContext";

// Pages
import LoginPage from "./pages/LoginPage";
import HomePage from "./pages/HomePage";
import MemoriesPage from "./pages/MemoriesPage";
import ChatPage from "./pages/ChatPage";
import ProfilePage from "./pages/ProfilePage";
import MemoryDetailsPage from "./pages/MemoryDetailsPage";
import CreateMemoryPage from "./pages/CreateMemoryPage";
import TimeCapsulePage from "./pages/TimeCapsulePage";
import MemoryTreePage from "./pages/MemoryTreePage";
import LanguageSelectionPage from "./pages/LanguageSelectionPage";
import HealingModePage from "./pages/HealingModePage";
import EmotionalCompassPage from "./pages/EmotionalCompassPage";
import SharedStoriesPage from "./pages/SharedStoriesPage";
import MemoryTimelinePage from "./pages/MemoryTimelinePage";

// Components
import Layout from "./components/Layout/Layout";
import LoadingScreen from "./components/Common/LoadingScreen";

// Create React Query client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 5 * 60 * 1000,
    },
  },
});

// Global styles
const globalStyles = (
  <GlobalStyles
    styles={{
      body: {
        background: "#F8F9FA",
        minHeight: "100vh",
        fontFamily: '"Roboto", "Segoe UI", "Arial", sans-serif',
        fontSize: "16px",
        lineHeight: 1.6,
        color: "#2C3E50",
      },
      "*": {
        boxSizing: "border-box",
      },
      "html, body, #root": {
        height: "100%",
      },
      "::-webkit-scrollbar": {
        width: "8px",
      },
      "::-webkit-scrollbar-track": {
        background: "#E1E8ED",
        borderRadius: "4px",
      },
      "::-webkit-scrollbar-thumb": {
        background: "linear-gradient(135deg, #2E3A59 0%, #4A5B7C 100%)",
        borderRadius: "4px",
        "&:hover": {
          background: "linear-gradient(135deg, #1A2332 0%, #2E3A59 100%)",
        },
      },
    }}
  />
);

// Protected Route component
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <LoadingScreen />;
  return user ? children : <Navigate to="/login" replace />;
};

// Public Route component
const PublicRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <LoadingScreen />;
  return user ? <Navigate to="/" replace /> : children;
};

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={professionalTheme}>
        <CssBaseline />
        {globalStyles}
        <AuthProvider>
          <LanguageProvider>
            <Router>
              <Routes>
                {/* Public routes */}
                <Route
                  path="/login"
                  element={
                    <PublicRoute>
                      <LoginPage />
                    </PublicRoute>
                  }
                />
                <Route
                  path="/language-selection"
                  element={
                    <ProtectedRoute>
                      <LanguageSelectionPage />
                    </ProtectedRoute>
                  }
                />

                {/* Protected routes */}
                <Route
                  path="/"
                  element={
                    <ProtectedRoute>
                      <Layout>
                        <HomePage />
                      </Layout>
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/memories"
                  element={
                    <ProtectedRoute>
                      <Layout>
                        <MemoriesPage />
                      </Layout>
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/memories/:id"
                  element={
                    <ProtectedRoute>
                      <Layout>
                        <MemoryDetailsPage />
                      </Layout>
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/memories/new"
                  element={
                    <ProtectedRoute>
                      <Layout>
                        <CreateMemoryPage />
                      </Layout>
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/chat"
                  element={
                    <ProtectedRoute>
                      <Layout>
                        <ChatPage />
                      </Layout>
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/profile"
                  element={
                    <ProtectedRoute>
                      <Layout>
                        <ProfilePage />
                      </Layout>
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/time-capsule"
                  element={
                    <ProtectedRoute>
                      <Layout>
                        <TimeCapsulePage />
                      </Layout>
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/memory-tree"
                  element={
                    <ProtectedRoute>
                      <Layout>
                        <MemoryTreePage />
                      </Layout>
                    </ProtectedRoute>
                  }
                />

                {/* ✅ Healing Mode Route */}
                <Route
                  path="/healing-mode"
                  element={
                    <ProtectedRoute>
                      <Layout>
                        <HealingModePage />
                      </Layout>
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/healing"
                  element={
                    <ProtectedRoute>
                      <Layout>
                        <HealingModePage />
                      </Layout>
                    </ProtectedRoute>
                  }
                />

                {/* Additional Feature Routes */}
                <Route
                  path="/emotional-compass"
                  element={
                    <ProtectedRoute>
                      <Layout>
                        <EmotionalCompassPage />
                      </Layout>
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/shared-stories"
                  element={
                    <ProtectedRoute>
                      <Layout>
                        <SharedStoriesPage />
                      </Layout>
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/memory-timeline"
                  element={
                    <ProtectedRoute>
                      <Layout>
                        <MemoryTimelinePage />
                      </Layout>
                    </ProtectedRoute>
                  }
                />
          
                {/* Catch all */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Router>

            {/* Toasts */}
            <ToastContainer
              position="bottom-right"
              autoClose={5000}
              hideProgressBar={false}
              newestOnTop={false}
              closeOnClick
              rtl={false}
              pauseOnFocusLoss
              draggable
              pauseOnHover
              theme="light"
              toastStyle={{
                borderRadius: "12px",
                boxShadow: "0 8px 25px rgba(0, 0, 0, 0.1)",
              }}
            />
          </LanguageProvider>
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;