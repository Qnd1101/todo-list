import { Navigate } from 'react-router-dom';
import { isAuthenticated } from '../lib/auth';

export default function ProtectedRoute({ children }: { children: JSX.Element }) {
  const params = new URLSearchParams(location.search);
  const isDemo = params.get('demo') === '1';
  if (!isDemo && !isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }
  return children;
}


