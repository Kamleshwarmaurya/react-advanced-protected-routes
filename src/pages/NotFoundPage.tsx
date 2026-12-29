import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="text-center">
      <h1 className="text-2xl font-semibold text-slate-900">Page not found</h1>
      <p className="mt-1 text-slate-600">There is nothing at this address.</p>
      <Link to="/" className="mt-4 inline-block text-indigo-700 hover:underline">
        Go home
      </Link>
    </section>
  );
}
