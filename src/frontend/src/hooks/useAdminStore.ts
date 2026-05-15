import { create } from "zustand";
import { persist } from "zustand/middleware";

const ADMIN_STORE_KEY = "jalwa_admin_session";

interface AdminState {
  adminToken: string | null;
  setAdminToken: (token: string) => void;
  clearAdminToken: () => void;
  isAdminAuthenticated: () => boolean;
}

export const useAdminStore = create<AdminState>()(
  persist(
    (set, get) => ({
      adminToken: null,
      setAdminToken: (token) => set({ adminToken: token }),
      clearAdminToken: () => set({ adminToken: null }),
      isAdminAuthenticated: () => get().adminToken !== null,
    }),
    {
      name: ADMIN_STORE_KEY,
      partialize: (state) => ({ adminToken: state.adminToken }),
    },
  ),
);
