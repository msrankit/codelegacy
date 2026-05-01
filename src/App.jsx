import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ProtectedRoute from './components/layout/ProtectedRoute';

import Home         from './pages/shared/Home';
import Browse       from './pages/shared/Browse';
import NotFound     from './pages/shared/NotFound';
import Login        from './pages/auth/Login';
import Register     from './pages/auth/Register';
import SeniorDashboard  from './pages/student/SeniorDashboard';
import JuniorDashboard  from './pages/student/JuniorDashboard';
import SubmitProject    from './pages/student/SubmitProject';
import TeacherDashboard from './pages/teacher/TeacherDashboard';

function AppShell() {
  const { user } = useApp();
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/browse" element={<Browse />} />
        <Route path="/login"    element={user ? <Navigate to={`/${user.role}-dashboard`} replace /> : <Login />} />
        <Route path="/register" element={user ? <Navigate to={`/${user.role}-dashboard`} replace /> : <Register />} />
        <Route path="/senior-dashboard" element={<ProtectedRoute allowedRoles={['senior']}><SeniorDashboard /></ProtectedRoute>} />
        <Route path="/junior-dashboard" element={<ProtectedRoute allowedRoles={['junior']}><JuniorDashboard /></ProtectedRoute>} />
        <Route path="/teacher-dashboard" element={<ProtectedRoute allowedRoles={['teacher']}><TeacherDashboard /></ProtectedRoute>} />
        <Route path="/submit" element={<ProtectedRoute allowedRoles={['senior']}><SubmitProject /></ProtectedRoute>} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
