import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth, type Role } from '../auth/AuthContext';

interface ProtectedRouteProps {
  /** Roles that may enter. Leave it out to allow any logged-in user. */
  allowedRoles?: Role[];
}

/**
 * A layout route that guards every child route, like an Angular `canActivate` guard.
 * Returning <Navigate> here is the React version of returning a UrlTree from a CanActivateFn.
 */
export default function ProtectedRoute({ allowedRoles }: ProtectedRouteProps) {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) {
    // Remember where they wanted to go (like a returnUrl), and replace the history entry.
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/forbidden" replace />;
  }

  return <Outlet />;
}
