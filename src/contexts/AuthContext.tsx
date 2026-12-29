import React, {
  createContext,
  useCallback,
  useContext,
  useState,
} from "react";

import {
  api,
  authStorage,
  AuthUserDTO,
} from "../services/api";

interface AuthContextValue {
  user: AuthUserDTO | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<AuthUserDTO | null>(() => {
    const token = authStorage.getToken();
    const storedUser = authStorage.getUser();

    if (!token || !storedUser) {
      authStorage.clear();
      return null;
    }

    return storedUser;
  });

  const login = useCallback(async (email: string, password: string) => {
    const response = await api.login(email, password);

    authStorage.setToken(response.access_token);
    authStorage.setUser(response.user);
    setUser(response.user);
  }, []);

  const logout = useCallback(() => {
    authStorage.clear();
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user && authStorage.getToken()),
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextValue => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth deve ser utilizado dentro de AuthProvider.");
  }

  return context;
};
