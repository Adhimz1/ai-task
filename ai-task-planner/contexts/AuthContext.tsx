"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { AuthContextType, LoginCredentials, RegisterData, Session } from '@/types/auth';
import * as authLib from '@/lib/auth';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [currentUser, setCurrentUser] = useState<Session | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Initialize default admin on first load
        authLib.initializeDefaultAdmin();

        // Check for existing session
        const user = authLib.getCurrentUser();
        setCurrentUser(user);
        setIsLoading(false);
    }, []);

    const login = async (credentials: LoginCredentials): Promise<boolean> => {
        const result = authLib.login(credentials);
        if (result.success && result.user) {
            setCurrentUser(result.user);
            return true;
        }
        return false;
    };

    const register = async (data: RegisterData): Promise<boolean> => {
        const result = authLib.register(data);
        return result.success;
    };

    const logout = () => {
        authLib.logout();
        setCurrentUser(null);
    };

    const value: AuthContextType = {
        currentUser,
        login,
        register,
        logout,
        isAuthenticated: currentUser !== null,
        isAdmin: currentUser?.role === 'admin',
    };

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
                <div className="text-white text-xl">Loading...</div>
            </div>
        );
    }

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
