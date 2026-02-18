import { Routes, Route } from "react-router";
import { AuthProvider } from "@/contexts/AuthContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import HomePage from "./pages/home";
import BorsePage from "./pages/borse";
import SegnalaPage from "./pages/segnala";
import GuidaISEEPage from "./pages/guida-isee";
import GuidaSuperioriPage from "./pages/guida-superiori";
import GuidaUniversitaPage from "./pages/guida-universita";
import GuidaDottoratoPage from "./pages/guida-dottorato";
import AboutPage from "./pages/about";
import NotFound from "./pages/not-found";
import AdminLoginPage from "./pages/admin/login";
import ModerazionePage from "./pages/admin/moderazioni";
import CaricaCsvPage from "./pages/admin/carica-csv";
import AdminSegnalazioniPage from "./pages/admin/segnalazioni";
import AdminUtentiPage from "./pages/admin/utenti";
import UserLoginPage from "./pages/auth/login";
import UserRegisterPage from "./pages/auth/register";
import FeedbackPage from "./pages/feedback";

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        {/* Public Routes */}
        <Route index element={<HomePage />} />
        <Route path="/borse" element={<BorsePage />} />
        <Route path="/segnala" element={<SegnalaPage />} />
        <Route path="/guida-isee" element={<GuidaISEEPage />} />
        <Route path="/guida-superiori" element={<GuidaSuperioriPage />} />
        <Route path="/guida-universita" element={<GuidaUniversitaPage />} />
        <Route path="/guida-dottorato" element={<GuidaDottoratoPage />} />
        <Route path="/about" element={<AboutPage />} />
        
        {/* Admin Auth Routes */}
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route path="/auth/login" element={<UserLoginPage />} />
        <Route path="/auth/register" element={<UserRegisterPage />} />
        <Route
          path="/feedback"
          element={
            <ProtectedRoute redirectTo="/auth/login">
              <FeedbackPage />
            </ProtectedRoute>
          }
        />
        
        {/* Protected Admin Routes */}
        <Route
          path="/admin/moderazioni"
          element={
            <ProtectedRoute requireAdmin redirectTo="/admin/login">
              <ModerazionePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/carica-csv"
          element={
            <ProtectedRoute requireAdmin redirectTo="/admin/login">
              <CaricaCsvPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/segnalazioni"
          element={
            <ProtectedRoute requireAdmin redirectTo="/admin/login">
              <AdminSegnalazioniPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/utenti"
          element={
            <ProtectedRoute requireAdmin redirectTo="/admin/login">
              <AdminUtentiPage />
            </ProtectedRoute>
          }
        />
        
        {/* 404 Catch-all */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AuthProvider>
  );
}
