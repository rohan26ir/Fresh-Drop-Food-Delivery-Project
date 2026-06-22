import { createContext, useState } from "react";

const AuthContext = createContext();

// Lazy initializer: reads localStorage once
const getStoredUser = () => {
  try {
    const stored = localStorage.getItem("freshdrop_user");
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(getStoredUser);

  const login = (userData) => {
    setUser(userData);
    localStorage.setItem("freshdrop_user", JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("freshdrop_user");
  };

  return (
    <AuthContext.Provider value={{ user, loading: false, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export { AuthContext };