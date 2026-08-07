import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Public pages
import Home from './pages/public/Home';

// Auth pages
import Login from './pages/auth/Login';

// Protected layout & Route wrapper
import ProtectedRoute from './components/admin/ProtectedRoute';
import AdminLayout from './components/admin/AdminLayout';

// Admin pages
import Dashboard from './pages/admin/Dashboard';
import MentorsPage from './pages/admin/MentorsPage';
import StudentsPage from './pages/admin/StudentsPage';
import ResourcesPage from './pages/admin/ResourcesPage';
import HighlightsPage from './pages/admin/HighlightsPage';
import TestimonialsPage from './pages/admin/TestimonialsPage';

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Landing Page */}
        <Route path="/" element={<Home />} />

        {/* Auth Route */}
        <Route path="/login" element={<Login />} />

        {/* Protected Admin Routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="mentors" element={<MentorsPage />} />
            <Route path="students" element={<StudentsPage />} />
            <Route path="resources" element={<ResourcesPage />} />
            <Route path="highlights" element={<HighlightsPage />} />
            <Route path="testimonials" element={<TestimonialsPage />} />
          </Route>
        </Route>

        {/* Fallback route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
