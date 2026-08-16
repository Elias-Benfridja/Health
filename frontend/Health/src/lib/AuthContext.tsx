import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { loginUser, logoutUser, registerUser, tokenStorage } from "./api";

interface AuthContextValue {
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (username: string, password: string) => Promise<void>;
  register: (
    username: string,
    password: string,
    email?: string
  ) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(
    Boolean(tokenStorage.getAccess())
  );
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAuthenticated(Boolean(tokenStorage.getAccess()));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  async function login(username: string, password: string) {
    setIsLoading(true);
    try {
      await loginUser({ username, password });
      setIsAuthenticated(true);
    } finally {
      setIsLoading(false);
    }
  }

  async function register(
    username: string,
    password: string,
    email?: string
  ) {
    setIsLoading(true);
    try {
      await registerUser({ username, password, email });
      await loginUser({ username, password });
      setIsAuthenticated(true);
    } finally {
      setIsLoading(false);
    }
  }

  function logout() {
    logoutUser();
    setIsAuthenticated(false);
  }

  return (
    <AuthContext.Provider
      value={{ isAuthenticated, isLoading, login, register, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside an AuthProvider");
  return ctx;
}
