import { create } from "zustand";

interface WalletState {
  balance: bigint;
  setBalance: (balance: bigint) => void;
  addBalance: (amount: bigint) => void;
  subtractBalance: (amount: bigint) => void;
}

export const useWalletStore = create<WalletState>()((set) => ({
  balance: 0n,
  setBalance: (balance) => set({ balance }),
  addBalance: (amount) => set((s) => ({ balance: s.balance + amount })),
  subtractBalance: (amount) => set((s) => ({ balance: s.balance - amount })),
}));
