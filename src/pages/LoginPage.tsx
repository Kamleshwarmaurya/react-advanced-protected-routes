import { useAuth, type Role } from '../auth/AuthContext';

export default function LoginPage() {
  const { user, login } = useAuth();

  // TODO: read where the user wanted to go from location.state.from (set by ProtectedRoute).
  //       Fall back to '/dashboard' when there is none.
  const from = '/dashboard';

  function handleLogin(role: Role) {
    login(role);
    // TODO: send the user back to `from` with useNavigate(), using { replace: true }
  }

  return (
    <section className="mx-auto max-w-sm text-center">
      <h1 className="text-2xl font-semibold text-slate-900">Log in</h1>
      <p className="mt-1 text-slate-600">Pick a fake account. After logging in you go back to {from}.</p>

      {user && (
        <p className="mt-4 rounded-lg bg-indigo-50 px-3 py-2 text-sm text-indigo-800">
          You are already signed in as {user.name} ({user.role}).
        </p>
      )}

      <div className="mt-6 flex flex-col gap-3">
        <button
          type="button"
          onClick={() => handleLogin('user')}
          className="rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
        >
          Log in as user
        </button>
        <button
          type="button"
          onClick={() => handleLogin('admin')}
          className="rounded-lg bg-slate-200 px-4 py-2 font-medium text-slate-800 hover:bg-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2"
        >
          Log in as admin
        </button>
      </div>
    </section>
  );
}
