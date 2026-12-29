import { Link } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

export default function ForbiddenPage() {
  const { user } = useAuth();

  return (
    <section className="text-center">
      <p className="text-5xl">⛔</p>
      <h1 className="mt-2 text-2xl font-semibold text-slate-900">Access denied</h1>
      <p className="mt-1 text-red-600">
        {user ? `Your role "${user.role}" can't open that page.` : "You can't open that page."}
      </p>
      <Link
        to="/"
        className="mt-6 inline-block rounded-lg bg-slate-200 px-4 py-2 font-medium text-slate-800 hover:bg-slate-300"
      >
        Back to home
      </Link>
    </section>
  );
}
