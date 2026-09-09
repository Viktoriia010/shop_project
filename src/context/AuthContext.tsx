import { createContext } from 'react';
interface AuthContextType {
    token: string | null;
    isAuthenticated: boolean;
    role: string | null;
    isAdmin: boolean;
    isModerator: boolean;
    login: (accessToken: string) => void;
    logout: () => void;
}
export const AuthContext = createContext<AuthContextType | null>(null);
