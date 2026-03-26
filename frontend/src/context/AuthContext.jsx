import { useState, createContext } from "react";
import toast from "react-hot-toast";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const initialToken = localStorage.getItem('token')
    const [token, setToken] = useState(initialToken)
    
    const [role, setRole] = useState(() => {
        if (!initialToken) return null
        try {
            const decoded = JSON.parse(atob(initialToken.split('.')[1]))
            return decoded.role
        } catch {
            return null
        }
    })

    const login = (nextToken) => {
        setToken(nextToken);
        localStorage.setItem("token", nextToken);
        const decoded = JSON.parse(atob(nextToken.split('.')[1]))
        setRole(decoded.role)
    }

    const logout = () => {
        setToken(null)
        localStorage.removeItem("token");
        setRole(null);
        toast.success("Logged out successfully")
    }

    return (
        <AuthContext.Provider value = {{token, login, logout, role}}>{children}</AuthContext.Provider>
    )
}
