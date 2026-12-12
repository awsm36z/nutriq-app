
import { create } from 'zustand';

import type { RoutineItem } from '@/types/supplement';

type RoutineState = {
  items: RoutineItem[];
  takenByDate: Record<string, string[]>;

  addItem: (item: Omit<RoutineItem, 'id'>) => void;
  removeItem: (id: string) => void;

  updateItem: (
    id: string,
    updates: Partial<Omit<RoutineItem, 'id'>>
  ) => void;

  toggleTaken: (date: string, id: string) => void;
};

export const useRoutineStore = create<RoutineState>((set) => ({
  items: [],
  takenByDate: {},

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

  toggleTaken: (date, id) =>
    set((state) => {
      const current = state.takenByDate[date] ?? [];

      return {
        takenByDate: {
          ...state.takenByDate,
          [date]: current.includes(id)
            ? current.filter((item) => item !== id)
            : [...current, id],
        },
      };
    }),
}));

