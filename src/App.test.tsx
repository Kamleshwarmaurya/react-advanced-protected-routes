import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { AuthProvider, DEMO_USERS, type User } from './auth/AuthContext';
import { AppRoutes } from './App';

function renderAt(path: string, user: User | null = null) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AuthProvider initialUser={user}>
        <AppRoutes />
      </AuthProvider>
    </MemoryRouter>,
  );
}

describe('protected routes', () => {
  it('a logged-out user visiting /dashboard is redirected to the login page', () => {
    renderAt('/dashboard');

    expect(screen.getByRole('heading', { name: 'Log in' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Dashboard' })).not.toBeInTheDocument();
  });

  it('a logged-in user sees the dashboard', () => {
    renderAt('/dashboard', DEMO_USERS.user);

    expect(screen.getByRole('heading', { name: 'Dashboard' })).toBeInTheDocument();
  });

  it('a user without the admin role is blocked from /admin', () => {
    renderAt('/admin', DEMO_USERS.user);

    expect(screen.getByRole('heading', { name: 'Access denied' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Admin panel' })).not.toBeInTheDocument();
  });

  it('an admin sees the admin page', () => {
    renderAt('/admin', DEMO_USERS.admin);

    expect(screen.getByRole('heading', { name: 'Admin panel' })).toBeInTheDocument();
  });

  it('after logging in, the user returns to the page they first asked for', async () => {
    const user = userEvent.setup();
    renderAt('/admin');

    // Guard sent us to the login page first...
    expect(screen.getByRole('heading', { name: 'Log in' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Log in as admin' }));

    // ...and after logging in we are back on /admin, not on the default /dashboard.
    expect(await screen.findByRole('heading', { name: 'Admin panel' })).toBeInTheDocument();
    expect(within(screen.getByRole('navigation', { name: 'Main' })).getByText('Ada')).toBeInTheDocument();
  });
});
