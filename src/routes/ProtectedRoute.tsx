import type { Role } from '../auth/AuthContext';

interface ProtectedRouteProps {
  /** Roles that may enter. Leave it out to allow any logged-in user. */
  allowedRoles?: Role[];
}

/**
 * A layout route that guards every child route, like an Angular `canActivate` guard.
 *
 * TODO:
 * 1. Read the user with useAuth() and the current location with useLocation().
 * 2. No user → return <Navigate to="/login" replace state={{ from: location }} />
 *    (remember where they wanted to go, like a returnUrl).
 * 3. User whose role is not in allowedRoles → return <Navigate to="/forbidden" replace />.
 * 4. Otherwise → return <Outlet /> so the child route renders.
 */
export default function ProtectedRoute({ allowedRoles }: ProtectedRouteProps) {
  return (
    <div className="rounded-xl border-2 border-dashed border-amber-300 bg-amber-50 p-6 text-center">
      <p className="text-3xl">🚧</p>
      <h2 className="mt-2 text-lg font-semibold text-amber-900">Guard not implemented yet</h2>
      <p className="mt-1 text-sm text-amber-800">
        Build the guard in <code>src/routes/ProtectedRoute.tsx</code>. Allowed roles here:{' '}
        <strong>{allowedRoles?.join(', ') ?? 'any logged-in user'}</strong>
      </p>
    </div>
  );
}
