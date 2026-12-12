import { create } from 'zustand';

type HealthState = {
  /** True once the user taps Continue on the Connect Apple Health card. */
  isConnected: boolean;
  connect: () => void;
  disconnect: () => void;
};

/** Mock Apple Health connection for the prototype (in memory only). */
export const useHealthStore = create<HealthState>((set) => ({
  isConnected: false,
  connect: () => set({ isConnected: true }),
  disconnect: () => set({ isConnected: false }),
}));
