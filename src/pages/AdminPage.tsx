const USERS = [
  { name: 'Sam', role: 'user' },
  { name: 'Ada', role: 'admin' },
  { name: 'Lin', role: 'user' },
];

export default function AdminPage() {
  return (
    <section>
      <h1 className="text-2xl font-semibold text-slate-900">Admin panel</h1>
      <p className="mt-1 text-slate-600">Only users with the admin role can see this page.</p>

      <ul className="mt-6 divide-y divide-slate-200 rounded-xl border border-slate-200">
        {USERS.map((u) => (
          <li key={u.name} className="flex items-center justify-between px-4 py-3">
            <span className="font-medium text-slate-800">{u.name}</span>
            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-600">{u.role}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
