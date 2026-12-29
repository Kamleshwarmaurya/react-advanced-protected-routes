import { NavLink, Outlet, Route, Routes } from 'react-router-dom';
import { useAuth } from './auth/AuthContext';
import ProtectedRoute from './routes/ProtectedRoute';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import AdminPage from './pages/AdminPage';
import ForbiddenPage from './pages/ForbiddenPage';
import NotFoundPage from './pages/NotFoundPage';

/**
 * All routes of the app. Exported on its own (without a router) so tests can
 * wrap it in a <MemoryRouter>, while main.tsx wraps it in a <BrowserRouter>.
 */
export function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="forbidden" element={<ForbiddenPage />} />

        {/* Guarded branch: any logged-in user (like canActivate: [authGuard]) */}
        <Route element={<ProtectedRoute allowedRoles={['user', 'admin']} />}>
          <Route path="dashboard" element={<DashboardPage />} />
        </Route>

        {/* Guarded branch: admins only (like canActivate: [roleGuard('admin')]) */}
        <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
          <Route path="admin" element={<AdminPage />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

function navClass({ isActive }: { isActive: boolean }) {
  return [
    'rounded-lg px-3 py-1.5 text-sm font-medium transition',
    isActive ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900',
  ].join(' ');
}

function Layout() {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="border-b border-slate-200 bg-white shadow-sm">
        <nav className="mx-auto flex max-w-3xl flex-wrap items-center gap-2 px-4 py-3" aria-label="Main">
          <span className="mr-3 font-semibold text-indigo-700">🛡️ Route Guards</span>
          <NavLink to="/" end className={navClass}>
            Home
          </NavLink>
          <NavLink to="/dashboard" className={navClass}>
            Dashboard
          </NavLink>
          <NavLink to="/admin" className={navClass}>
            Admin
          </NavLink>

          <div className="ml-auto flex items-center gap-3 text-sm">
            {user ? (
              <>
                <span className="text-slate-600">
                  Signed in as <strong className="text-slate-900">{user.name}</strong>{' '}
                  <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-xs font-medium text-indigo-700">
                    {user.role}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={logout}
                  className="rounded-lg bg-slate-200 px-3 py-1.5 font-medium text-slate-800 hover:bg-slate-300"
                >
                  Log out
                </button>
              </>
            ) : (
              <>
                <span className="text-slate-500">Not signed in</span>
                <NavLink
                  to="/login"
                  className="rounded-lg bg-indigo-600 px-3 py-1.5 font-medium text-white hover:bg-indigo-700"
                >
                  Log in
                </NavLink>
              </>
            )}
          </div>
        </nav>
      </header>

      <main className="px-4 py-10">
        <div className="mx-auto max-w-3xl rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
