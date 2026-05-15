import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { UserPublic } from "../backend.d";

interface AuthState {
  user: UserPublic | null;
  token: string | null;
  setAuth: (user: UserPublic, token: string) => void;
  logout: () => void;
  isAdmin: () => boolean;
  isAuthenticated: () => boolean;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      setAuth: (user, token) => set({ user, token }),
      logout: () => set({ user: null, token: null }),
      isAdmin: () => get().user?.isAdmin ?? false,
      isAuthenticated: () => get().token !== null && get().user !== null,
    }),
    {
      name: "jalwa-auth",
      partialize: (state) => ({ token: state.token, user: state.user }),
    },
  ),
);
