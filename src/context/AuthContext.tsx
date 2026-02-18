"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { UserProfile, MOCK_USER } from "@/data/mockData";

interface AuthContextType {
    user: UserProfile | null;
    isLoading: boolean;
    login: () => Promise<void>;
    logout: () => void;
    updateUser: (updatedUser: UserProfile) => void;
}

const AuthContext = createContext<AuthContextType>({
    user: null,
    isLoading: true,
    login: async () => { },
    logout: () => { },
    updateUser: () => { },
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
    children,
}) => {
    const [user, setUser] = useState<UserProfile | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Check local storage on mount
        const storedUser = localStorage.getItem("prep_in_user");
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setIsLoading(false);
    }, []);

    const login = async () => {
        setIsLoading(true);
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000));

        const loggedInUser = MOCK_USER; // Use mock user
        setUser(loggedInUser);
        localStorage.setItem("prep_in_user", JSON.stringify(loggedInUser));
        setIsLoading(false);
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("prep_in_user");
    };

    const updateUser = (updatedUser: UserProfile) => {
        setUser(updatedUser);
        localStorage.setItem("prep_in_user", JSON.stringify(updatedUser));
    };

    return (
        <AuthContext.Provider value={{ user, isLoading, login, logout, updateUser }}>
            {children}
        </AuthContext.Provider>
    );
};
