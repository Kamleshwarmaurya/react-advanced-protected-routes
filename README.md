# Protected Routes (Route Guards)

**Level:** Advanced · **Stack:** React 19 + TypeScript + Vite + Tailwind + React Router 7

> You are on the **solution** branch. Switch to `main` for the starter.

Practise guarding pages by login and by role with React Router layout routes, the React version of Angular route guards.

## Open in StackBlitz

- Starter: https://stackblitz.com/github/Kamleshwarmaurya/react-advanced-protected-routes
- Solution: https://stackblitz.com/github/Kamleshwarmaurya/react-advanced-protected-routes/tree/solution

## Run locally

```bash
npm install
npm run start
npm test
```

## Your task

The app has a nav bar and five pages: Home (public), Login, Dashboard (any logged-in user), Admin (admins only) and Forbidden.
Right now the guarded pages only show a "Guard not implemented yet" box. Finish the fake auth context, build a
`ProtectedRoute` layout route that redirects logged-out users to `/login` and wrong roles to `/forbidden`, and make the
login page send the user back to the page they first asked for.

## Requirements

- [ ] `login(role)` in `AuthProvider` sets the user to `DEMO_USERS[role]`; `logout()` sets it back to `null`.
- [ ] `ProtectedRoute` is a layout route: it renders `<Outlet />` when the user may enter.
- [ ] Logged out → `<Navigate to="/login" replace state={{ from: location }} />`.
- [ ] Logged in but role not in `allowedRoles` → `<Navigate to="/forbidden" replace />`.
- [ ] `LoginPage` reads `location.state.from` (default `/dashboard`) and navigates there with `replace: true` after logging in.
- [ ] The nav bar shows who is signed in and a working **Log out** button.

## Test cases

1. a logged-out user visiting /dashboard is redirected to the login page
2. a logged-in user sees the dashboard
3. a user without the admin role is blocked from /admin
4. an admin sees the admin page
5. after logging in, the user returns to the page they first asked for

## Hints

- Angular equivalent: a `CanActivateFn` on the route (`canActivate: [authGuard]`) that returns `true` or a `UrlTree`
  (`router.createUrlTree(['/login'], { queryParams: { returnUrl: state.url } })`). Here `<Navigate>` is the `UrlTree`.
- A route with an `element` but no `path` is a *layout route*: every child route renders inside its `<Outlet />`.
  Wrapping children in `<ProtectedRoute>` is like putting `canActivate` on a parent route in Angular.
- `replace` on `<Navigate>` / `navigate(to, { replace: true })` swaps the history entry, so Back doesn't bounce the
  user into the guard again (like `replaceUrl: true`).
- Pass the blocked location in router `state` (`useLocation().state`) instead of a `returnUrl` query param.
- Look up: `useLocation`, `useNavigate`, `Navigate`, `Outlet`, `MemoryRouter` (for tests).

## Files to work in

- `src/auth/AuthContext.tsx` — `login` / `logout`
- `src/routes/ProtectedRoute.tsx` — the guard
- `src/pages/LoginPage.tsx` — redirect back to `from`
- `src/App.tsx` — route table (already wired, read it) · `src/App.test.tsx` — tests

← Back to the [React practice index](https://github.com/Kamleshwarmaurya/react-practice-index)
