import { useAuth } from '../auth/AuthContext';

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <section>
      <h1 className="text-2xl font-semibold text-slate-900">Dashboard</h1>
      <p className="mt-1 text-slate-600">Only logged-in users can see this page.</p>

      <div className="mt-6 rounded-xl bg-indigo-50 p-4 text-indigo-900">
        Welcome, <strong>{user?.name}</strong>! You are logged in with the role <strong>{user?.role}</strong>.
      </div>

      <ul className="mt-4 grid gap-3 sm:grid-cols-3">
        {['3 open tasks', '12 messages', '1 report due'].map((item) => (
          <li key={item} className="rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-700">
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
