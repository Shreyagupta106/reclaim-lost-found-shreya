import { createContext, useContext, useEffect, useState } from "react";
import API from "../services/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        try { return JSON.parse(localStorage.getItem("user")) || null; }
        catch { localStorage.removeItem("user"); return null; }
    });

    const [token, setToken] = useState(
        localStorage.getItem("token") || null
    );

    useEffect(() => {
        const clearSession = () => { setToken(null); setUser(null); };
        window.addEventListener("reclaim:unauthorized", clearSession);
        return () => window.removeEventListener("reclaim:unauthorized", clearSession);
    }, []);

    // REGISTER
    const register = async (userData) => {
        const response = await API.post("/auth/register", userData);

        const { token, user } = response.data;

        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(user));

        setToken(token);
        setUser(user);

        return response.data;
    };

    // LOGIN
    const login = async (credentials) => {
        const response = await API.post("/auth/login", credentials);

        const { token, user } = response.data;

        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(user));

        setToken(token);
        setUser(user);

        return response.data;
    };

    // LOGOUT
    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        setToken(null);
        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                token,
                register,
                login,
                logout,
                isAuthenticated: !!token
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

// CUSTOM HOOK
export const useAuth = () => {
    return useContext(AuthContext);
};
