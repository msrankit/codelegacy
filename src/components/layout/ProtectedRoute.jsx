import { Navigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';

export default function ProtectedRoute({ children, allowedRoles }) {
  const { user } = useApp();
  if (!user) return <Navigate to="/login" replace />;
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    const redirectMap = { teacher: '/teacher-dashboard', senior: '/senior-dashboard', junior: '/junior-dashboard' };
    return <Navigate to={redirectMap[user.role] || '/'} replace />;
  }
  return children;
}
