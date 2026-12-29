import { Link } from 'react-router-dom';

const ROUTES = [
  { path: '/', who: 'Everyone', note: 'Public page' },
  { path: '/dashboard', who: 'Any logged-in user', note: 'Logged out → /login' },
  { path: '/admin', who: 'Admins only', note: 'Logged out → /login, role "user" → /forbidden' },
];

export default function HomePage() {
  return (
    <section>
      <h1 className="text-2xl font-semibold text-slate-900">Protected routes practice</h1>
      <p className="mt-1 text-slate-600">
        Guard pages by login and by role, the React Router way of Angular&apos;s <code>canActivate</code>.
      </p>

      <ul className="mt-6 divide-y divide-slate-200 rounded-xl border border-slate-200">
        {ROUTES.map((r) => (
          <li key={r.path} className="flex flex-wrap items-center gap-3 px-4 py-3">
            <Link to={r.path} className="font-mono text-sm font-medium text-indigo-700 hover:underline">
              {r.path}
            </Link>
            <span className="text-sm text-slate-800">{r.who}</span>
            <span className="ml-auto text-xs text-slate-500">{r.note}</span>
          </li>
        ))}
      </ul>

      <p className="mt-4 text-sm text-slate-500">
        Try opening <strong>/admin</strong> while logged out, then log in as an admin: you should land back on the
        admin page.
      </p>
    </section>
  );
}
