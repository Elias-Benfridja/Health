import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./lib/AuthContext";
import { ProtectedRoute } from "./lib/ProtectedRoute";

import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import DashboardPage from "./pages/DashboardPage";
import LogSeizurePage from "./pages/LogSeizurePage";
import LogContextPage from "./pages/LogContextPage";
import EditSeizurePage from "./pages/EditSeizurePage";
import EditContextPage from "./pages/EditContextPage";
import ActivityPage from "./pages/ActivityPage";
import DoctorReportPage from "./pages/DoctorReportPage";
import ProfilePage from "./pages/ProfilePage";

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          <Route
            path="/"
            element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/log/seizure"
            element={
              <ProtectedRoute>
                <LogSeizurePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/log/context"
            element={
              <ProtectedRoute>
                <LogContextPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/log/seizure/:id"
            element={
              <ProtectedRoute>
                <EditSeizurePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/log/context/:id"
            element={
              <ProtectedRoute>
                <EditContextPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/activity"
            element={
              <ProtectedRoute>
                <ActivityPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/report"
            element={
              <ProtectedRoute>
                <DoctorReportPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
