import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { AuthProvider } from './context/AuthContext';
import { AccessibilityProvider } from './context/AccessibilityContext';
import { DataProvider } from './context/DataContext';
import Header from './components/Header';
import LandingPage from './pages/LandingPage';
import ChatbotPage from './pages/ChatbotPage';
import BookingPage from './pages/BookingPage';
import ResourcesPage from './pages/ResourcesPage';
import ForumPage from './pages/ForumPage';
import AdminDashboard from './pages/AdminDashboard';
import ProfilePage from './pages/ProfilePage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';

function App() {
  return (
    <AccessibilityProvider>
      <LanguageProvider>
        <AuthProvider>
          <DataProvider>
            <Router>
              <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
                <Header />
                <Routes>
                  <Route path="/" element={<LandingPage />} />
                  <Route path="/chat" element={<ChatbotPage />} />
                  <Route path="/booking" element={<BookingPage />} />
                  <Route path="/resources" element={<ResourcesPage />} />
                  <Route path="/forum" element={<ForumPage />} />
                  <Route path="/admin" element={<AdminDashboard />} />
                  <Route path="/profile" element={<ProfilePage />} />
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/signup" element={<SignupPage />} />
                </Routes>
              </div>
            </Router>
          </DataProvider>
        </AuthProvider>
      </LanguageProvider>
    </AccessibilityProvider>
  );
}

export default App;