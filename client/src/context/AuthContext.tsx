import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from 'react';

type AuthContextType = {
  isAuthenticated: boolean;
  user: string | null;
  register: (username: string, email: string, password: string) => boolean;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  loading: boolean;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const USERS_KEY = 'demo_users';
const AUTH_KEY = 'demo_auth_users';

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [user, setUser] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem(AUTH_KEY);
    if (savedUser) {
      setUser(savedUser);
      setIsAuthenticated(true);
    }
    setLoading(false)
  }, []);

  const register = (username: string, email: string, password: string) => {
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || '{}');

    if (users[email]) {
      return false;
    }

    users[email] = { username, password };
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    return true;
  };

  const login = (email: string, passoword: string) => {
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || '{}');

    if (users[email] && users[email].password === passoword) {
      localStorage.setItem(AUTH_KEY, email);
      setUser(email);
      setIsAuthenticated(true);
      return true;
    }

    return false;
  };

  const logout = () => {
    localStorage.removeItem(AUTH_KEY);
    setUser(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider
      value={{ isAuthenticated, user, register, login, logout, loading }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
