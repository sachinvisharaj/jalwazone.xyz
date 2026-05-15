import { al as create } from "./index-BXekjxEf.js";
const useWalletStore = create()((set) => ({
  balance: 0n,
  setBalance: (balance) => set({ balance }),
  addBalance: (amount) => set((s) => ({ balance: s.balance + amount })),
  subtractBalance: (amount) => set((s) => ({ balance: s.balance - amount }))
}));
export {
  useWalletStore as u
};
