
import React, {
  createContext,
  useState,
  useEffect,
  useCallback
} from "react";

import api from "../services/api";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(() => {
    try {
      const savedAdmin = localStorage.getItem("hadi-admin");
      return savedAdmin ? JSON.parse(savedAdmin) : null;
    } catch {
      localStorage.removeItem("hadi-admin");
      return null;
    }
  });

  const [token, setToken] = useState(() =>
    localStorage.getItem("hadi-admin-token")
  );

  const [loading, setLoading] = useState(true);

  // Admin logout
  const logout = useCallback(() => {
    localStorage.removeItem("hadi-admin-token");
    localStorage.removeItem("hadi-admin");

    setToken(null);
    setAdmin(null);
  }, []);

  // Verify saved login session
  useEffect(() => {
    let cancelled = false;

    const verifySession = async () => {
      if (!token || !admin) {
        setLoading(false);
        return;
      }

      try {
        await api.get("/auth/verify");
      } catch (error) {
        if (!cancelled) {
          logout();
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    verifySession();

    return () => {
      cancelled = true;
    };
  }, [token, admin, logout]);

  // Admin login
  const login = async (email, password) => {
    try {
      const response = await api.post("/auth/login", {
        email,
        password
      });

      const {
        token: newToken,
        admin: adminData
      } = response.data;

      if (!newToken || !adminData) {
        throw new Error("Invalid login response.");
      }

      localStorage.setItem("hadi-admin-token", newToken);
      localStorage.setItem("hadi-admin", JSON.stringify(adminData));

      setToken(newToken);
      setAdmin(adminData);

      return {
        success: true,
        admin: adminData
      };

    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.message ||
          error.message ||
          "Login failed. Please try again."
      };
    }
  };

  return (
    <AuthContext.Provider
      value={{
        admin,
        token,
        loading,
        isAuthenticated: Boolean(token && admin),
        login,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
