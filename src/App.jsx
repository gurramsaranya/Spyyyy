import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { AppDataProvider } from './context/AppDataContext';
import HackathonDemoBar from './components/HackathonDemoBar';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Toast from './components/Toast';

// Pages
import HomePage from './pages/HomePage';
import DestinationsPage from './pages/DestinationsPage';
import DestinationDetailPage from './pages/DestinationDetailPage';
import GuidesPage from './pages/GuidesPage';
import GuideProfilePage from './pages/GuideProfilePage';
import TouristDashboard from './pages/TouristDashboard';
import GuideDashboard from './pages/GuideDashboard';
import AdminDashboard from './pages/AdminDashboard';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <AppDataProvider>
          <div className="flex flex-col min-h-screen bg-slate-50 text-slate-800">
            {/* Top Interactive Evaluation Bar for Hackathon Judges */}
            <HackathonDemoBar />

            {/* Main Application Navbar */}
            <Navbar />

            {/* Main Body View */}
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/destinations" element={<DestinationsPage />} />
                <Route path="/destinations/:id" element={<DestinationDetailPage />} />
                <Route path="/guides" element={<GuidesPage />} />
                <Route path="/guides/:id" element={<GuideProfilePage />} />
                <Route path="/dashboard/tourist" element={<TouristDashboard />} />
                <Route path="/dashboard/guide" element={<GuideDashboard />} />
                <Route path="/dashboard/admin" element={<AdminDashboard />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>

            {/* Footer with Project Specs & Tech Info */}
            <Footer />

            {/* Floating Notifications */}
            <Toast />
          </div>
        </AppDataProvider>
      </AuthProvider>
    </Router>
  );
}
