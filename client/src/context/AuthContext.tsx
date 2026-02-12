import React, { createContext, useState, useEffect, useContext } from 'react';
import api from '../api/axios';
import secureStorage from '../utils/secureStorage';
import { requestFCMToken } from '../utils/notificationUtils';


interface User {
    _id: string;
    name: string;
    email: string;
    role: 'user' | 'admin';
    token: string;
}

interface AuthContextType {
    user: User | null;
    loading: boolean;
    login: (userData: User) => void;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);



    // ...

    useEffect(() => {
        const checkSession = async () => {
            // 1. Check if we have user info locally for immediate UI
            const storedUser = secureStorage.getItem('user');
            if (storedUser) {
                setUser(storedUser);
            }

            // 2. Only verify with backend if we have local user data (avoid 403 for guests)
            if (storedUser) {
                try {
                    const { data } = await api.post('/auth/refresh');
                    if (data.success) {
                        // Update access token
                        const updatedUser = { ...storedUser, accessToken: data.data.accessToken };
                        setUser(updatedUser);
                        secureStorage.setItem('user', updatedUser);
                        // Request notification permission/token on session restore
                        requestFCMToken();
                    }
                } catch (error) {
                    // Refresh failed = session invalid
                    setUser(null);
                    secureStorage.removeItem('user');
                }
            }
            setLoading(false);
        };
        checkSession();
    }, []);



    const login = (userData: User) => {
        setUser(userData);
        secureStorage.setItem('user', userData); // Store basic info + access token
    };

    const logout = async () => {
        try {
            const storedUser = secureStorage.getItem('user'); // Use secureStorage

            if (storedUser) {
                // We'll update the backend API call in the next step to use ID or just logout
                await api.post('/auth/logout');
            }
        } catch (error) {
            console.error('Logout failed', error);
        }
        setUser(null);
        secureStorage.removeItem('user'); // Use secureStorage
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
