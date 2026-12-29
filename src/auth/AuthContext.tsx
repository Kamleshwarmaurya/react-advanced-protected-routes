import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';

export type Role = 'user' | 'admin';

export interface User {
  name: string;
  role: Role;
}

interface AuthContextValue {
  user: User | null;
  login: (role: Role) => void;
  logout: () => void;
}

/** Fake accounts: a real app would get the user back from an API. */
export const DEMO_USERS: Record<Role, User> = {
  user: { name: 'Sam', role: 'user' },
  admin: { name: 'Ada', role: 'admin' },
};

const AuthContext = createContext<AuthContextValue | null>(null);

interface AuthProviderProps {
  children: ReactNode;
  /** Lets tests start already logged in. */
  initialUser?: User | null;
}

export function AuthProvider({ children, initialUser = null }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(initialUser);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      login: (role) => {
        // TODO: set the user to DEMO_USERS[role]
        void role;
      },
      logout: () => {
        // TODO: clear the user (set it to null)
      },
    }),
    [user],
  );

  void setUser; // remove this line once login/logout use setUser
  return <AuthContext value={value}>{children}</AuthContext>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
}
