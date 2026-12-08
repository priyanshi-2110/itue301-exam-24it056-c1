
import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [customer, setCustomer] = useState(
        JSON.parse(localStorage.getItem("customer")) || null
    );
    const [token, setToken] = useState(localStorage.getItem("token") || "");
    const [role, setRole] = useState(
        JSON.parse(localStorage.getItem("customer"))?.role || ""
    );

    const login = (data) => {
        setCustomer(data.customer);
        setToken(data.token);
        setRole(data.customer.role);
        localStorage.setItem("customer", JSON.stringify(data.customer));
        localStorage.setItem("token", data.token);
    };

    const logout = () => {
        setCustomer(null);
        setToken("");
        setRole("");
        localStorage.clear();
    };

    return (
        <AuthContext.Provider value={{ customer, token, role, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);
