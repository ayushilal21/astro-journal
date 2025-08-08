import { useState, useEffect, createContext, useContext, ReactNode } from 'react';
import { authService, User, AuthState } from '@/services/authService';

interface AuthContextType extends AuthState {
    login: (email: string, password: string) => Promise<void>;
    register: (email: string, password: string, name: string, zodiacSign: string, birthDate: string) => Promise<void>;
    logout: () => void;
    updateProfile: (updates: Partial<Omit<User, 'id' | 'email' | 'createdAt'>>) => Promise<void>;
    loading: boolean;
    error: string | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) throw new Error("useAuth must be used within an AuthProvider");
    return context;
};

interface AuthProviderProps {
    children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        // Check for existing authentication on app start
        const currentUser = authService.getCurrentUser();
        setUser(currentUser);
        setLoading(false);
    }, []);

    const login = async (email: string, password: string) => {
        setLoading(true);
        setError(null);

        try {
            const user = authService.login(email, password);
            setUser(user);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Login failed');
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const register = async (email: string, password: string, name: string, zodiacSign: string, birthDate: string) => {
        setLoading(true);
        setError(null);

        try {
            const user = authService.register(email, password, name, zodiacSign, birthDate);
            setUser(user);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Registration failed');
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const logout = () => {
        authService.logout();
        setUser(null);
        setError(null);
    };

    const updateProfile = async (updates: Partial<Omit<User, 'id' | 'email' | 'createdAt'>>) => {
        setLoading(true);
        setError(null);

        try {
            const updatedUser = authService.updateProfile(updates);
            setUser(updatedUser);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Profile update failed');
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const value: AuthContextType = {
        user,
        isAuthenticated: !!user,
        login,
        register,
        logout,
        updateProfile,
        loading,
        error
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};