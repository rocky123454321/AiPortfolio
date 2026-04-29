import { create } from "zustand";
import { persist } from "zustand/middleware";

interface AuthUser {
    id: string;
    name: string;
    profile: number;
}

interface AuthState {
    user: AuthUser | null;
    token: string | null;
    isAuthenticated: boolean;
    login: (name: string, password: string) => Promise<void>;
    signup: (name: string, password: string) => Promise<void>;
    logout: () => void;
}

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000";

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            token: null,
            isAuthenticated: false,

            signup: async (name, password) => {
                const res = await fetch(`${API_URL}/auth/signup`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ name, password }),
                });
                const data = await res.json();
                if (!res.ok) throw new Error(data.message);
                set({ token: data.token, user: data.user, isAuthenticated: true });
            },

            login: async (name, password) => {
                const res = await fetch(`${API_URL}/auth/login`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ name, password }),
                });
                const data = await res.json();
                if (!res.ok) throw new Error(data.message);
                set({ token: data.token, user: data.user, isAuthenticated: true });
            },

            logout: () => {
                localStorage.removeItem('token'); // or whatever storage you use
                set({ token: null, user: null, isAuthenticated: false });
              },
        }),
        {
            name: "auth-storage",
            partialize: (state) => ({
                user: state.user,
                token: state.token,
                isAuthenticated: state.isAuthenticated,
            }),
        }
    )
);