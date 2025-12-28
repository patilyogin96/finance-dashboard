import { create } from "zustand";

interface StockItem {
  symbol: string;
  price: number;
}

interface WatchlistState {
  watchlist: StockItem[];
  addStock: (item: StockItem) => void;
}

export const useWatchlistStore = create<WatchlistState>((set) => ({
  watchlist: [],

  addStock: (item) =>
    set((state) => ({
      watchlist: [...state.watchlist, item],
    })),
}));
