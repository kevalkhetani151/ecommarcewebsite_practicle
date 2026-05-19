import { Navigate } from 'react-router-dom';
import { useAppSelector } from '../../hooks/useStore';

export const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const user = useAppSelector(s => s.auth.user);
  return user ? <>{children}</> : <Navigate to="/login" replace />;
};
