"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import type { User } from "@/types/user";
import Cookies from "js-cookie";
interface AuthContextType {
    user: User | null;
    setUser: (user: User | null) => void;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUserState] = useState<User | null>(null);

    useEffect(() => {
        const storedUser = Cookies.get("auth_user");
        if (storedUser) {
            try {
                setUserState(JSON.parse(storedUser));
            } catch {
                Cookies.remove("auth_user");
            }
        }
    }, []);

    function setUser(user: User | null) {
        if (user) {
            Cookies.set("auth_user", JSON.stringify(user));
            setUserState(user);
        } else {
            Cookies.remove("auth_user");
            setUserState(null);
        }
    }


    function logout() {
        Cookies.remove("auth_user");
        setUserState(null);
    }

    return (
        <AuthContext.Provider value={{ user, setUser, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) throw new Error("useAuth must be used within AuthProvider");
    return context;
}
