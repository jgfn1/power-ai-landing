"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import { authService } from "../services/api";

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

interface AuthContextType {
  isAuthenticated: boolean;
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if user is authenticated on initial load
    const token = Cookies.get("token");
    console.log("Initial auth check, token present:", !!token);
    if (token) {
      loadUserData(token);
    } else {
      setIsLoading(false);
    }
  }, []);

  const loadUserData = async (token: string) => {
    try {
      console.log("Loading user data with token");
      const { user } = await authService.getCurrentUser(token);
      console.log("User data loaded successfully:", user.email);
      setUser({
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      });
      setIsAuthenticated(true);
    } catch (error) {
      // If token is invalid, clear it
      console.error("Error loading user data:", error);
      Cookies.remove("token");
      setIsAuthenticated(false);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    try {
      // Call the real login API
      const response = await authService.login({ email, password });

      // Store token in cookies
      Cookies.set("token", response.token, { expires: 7 }); // expires in 7 days

      // Set user data
      setUser({
        id: response.user.id,
        name: response.user.name,
        email: response.user.email,
        role: response.user.role,
      });

      setIsAuthenticated(true);
      setIsLoading(false);
      return true;
    } catch (_error) {
      setIsLoading(false);
      return false;
    }
  };

  const logout = () => {
    Cookies.remove("token");
    setUser(null);
    setIsAuthenticated(false);
    router.push("/login");
  };

  return (
    <AuthContext.Provider
      value={{ isAuthenticated, user, login, logout, isLoading }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
