import {useState} from "react";
import { AuthContext } from "./AuthContext";
import {customFetch} from "@/api/customFetch.ts";
import {jwtDecode} from "jwt-decode";


interface JwtPayload {
    "http://schemas.microsoft.com/ws/2008/06/identity/claims/role"?: string;
}



export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [token, setToken] = useState<string | null>(() =>
        localStorage.getItem('accessToken')
    );

    const isAuthenticated = !!token;
    const role = (() =>
    {
        if (!token) return null;
        try {
            const decoded = jwtDecode<JwtPayload>(token);

            return decoded[
                "http://schemas.microsoft.com/ws/2008/06/identity/claims/role"
                ] ?? null;
        } catch {
            return null;
        } })();
    const isAdmin = role === "Admin";
    const isModerator = role === "Moderator";

    const login = (accessToken: string) => {
        localStorage.setItem('accessToken', accessToken);
        setToken(accessToken);
    };
    const logout = async () => {
        try {
            await customFetch("auth/logout", {
                method: "POST",
            });
        } catch (error) {
            console.error("Logout error:", error);
        } finally {
            localStorage.removeItem("accessToken");
            setToken(null);
        }
    };
    return (
        <AuthContext.Provider  value={{
            token,
            isAuthenticated,
            role,
            isAdmin,
            isModerator,
            login,
            logout,
        }}>
            {children}
        </AuthContext.Provider>
    );
};
