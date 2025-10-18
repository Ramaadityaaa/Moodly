import React from 'react'; // <-- TAMBAHKAN BARIS INI
import { Routes, Route, Navigate, Outlet, useLocation } from "react-router-dom";
import Onboarding from "./Onboarding.jsx";
import LoginPage from "./LoginPage.jsx";
import RegisterPage from "./RegisterPage.jsx";
import ForgotPassword from "./ForgotPassword.jsx";
import VerifyCode from "./VerifyCode.jsx";
import ResetPassword from "./ResetPassword.jsx";
import HomePage from "./pages/HomePage.jsx";
import BottomNav from "./components/BottomNav.jsx";
import CompleteAddressPage from "./AddressPage.jsx";
import CreatePasswordPage from "./CreatePasswordPage.jsx";


// Layout untuk menempelkan BottomNav hanya di tab utama
function Shell() {
  const location = useLocation();
  const showBottom = ["/home", "/konseling", "/riwayat", "/profil"].includes(location.pathname);

  return (
    <>
      <Outlet />
      {showBottom && <BottomNav />}
    </>
  );
}

// Placeholder halaman tab lain (boleh ganti nanti)
function Placeholder({ title }) {
  return (
    <div className="max-w-lg mx-auto p-4">
      <h2 className="text-2xl font-semibold text-gray-800">{title}</h2>
      <p className="text-gray-600">Konten menyusul…</p>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      {/* Halaman dengan BottomNav */}
      <Route element={<Shell />}>
        <Route path="/home" element={<HomePage />} />
        <Route path="/konseling" element={<Placeholder title="Konseling" />} />
        <Route path="/riwayat" element={<Placeholder title="Riwayat" />} />
        <Route path="/profil" element={<Placeholder title="Profil" />} />
      </Route>

      {/* Halaman onboarding & auth (tanpa BottomNav) */}
      <Route path="/onboarding" element={<Onboarding />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/verify" element={<VerifyCode />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="/create-password" element={<CreatePasswordPage />} />


      {/* Tambahkan route untuk AddressPage */}
      <Route path="/address" element={<CompleteAddressPage />} />

      {/* Default & fallback: SELALU ke onboarding */}
      <Route path="/" element={<Navigate to="/onboarding" replace />} />
      <Route path="*" element={<Navigate to="/onboarding" replace />} />
    </Routes>
  );
}

