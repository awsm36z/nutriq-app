
import { create } from 'zustand';

import type { RoutineItem } from '@/types/supplement';

type RoutineState = {
  items: RoutineItem[];
  addItem: (item: Omit<RoutineItem, 'id'>) => void;
  removeItem: (id: string) => void;
  updateItem: (
    id: string,
    updates: Partial<Omit<RoutineItem, 'id'>>
  ) => void;
};

/**
 * The user's supplement routine, shared across screens.
 * Add supplement writes to it; the Today screen reads from it.
 * In-memory for the prototype (resets when the app restarts).
 */
export const useRoutineStore = create<RoutineState>((set) => ({
  items: [],

  addItem: (item) =>
    set((state) => ({
      items: [
        ...state.items,
        { ...item, id: `${item.supplementId}-${Date.now()}` },
      ],
    })),

  removeItem: (id) =>
    set((state) => ({
      items: state.items.filter((item) => item.id !== id),
    })),

  updateItem: (id, updates) =>
    set((state) => ({
      items: state.items.map((item) =>
        item.id === id
          ? { ...item, ...updates }
          : item
      ),
    })),
}));
