import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [customer, setCustomer] = useState(null);
  const [token, setToken] = useState(null);

  const login = (customerData, authToken) => {
    setCustomer(customerData);
    setToken(authToken);
  };

  const logout = () => {
    setCustomer(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider
      value={{
        customer,
        token,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}