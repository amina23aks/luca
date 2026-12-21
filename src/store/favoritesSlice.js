import { createSlice } from "@reduxjs/toolkit";
import { findProduct } from "../lib/catalog";
import { readStorage } from "../lib/storage";
const saved = readStorage("favoriteIds", []);
const items = Array.isArray(saved)
  ? [...new Set(saved)].map(findProduct).filter(Boolean)
  : [];
const slice = createSlice({
  name: "favorites",
  initialState: { items },
  reducers: {
    refreshCatalog(state) {
      state.items = state.items
        .map((item) => findProduct(item.id))
        .filter(Boolean);
    },
    addFavorite(state, { payload }) {
      const p = findProduct(payload?.id);
      if (p && !state.items.some((i) => i.id === p.id)) state.items.push(p);
    },
    removeFavorite(state, { payload }) {
      state.items = state.items.filter((i) => i.id !== payload.id);
    },
    toggleFavorite(state, { payload }) {
      const p = findProduct(payload?.id);
      if (!p) return;
      const exists = state.items.some((i) => i.id === p.id);
      state.items = exists
        ? state.items.filter((i) => i.id !== p.id)
        : [...state.items, p];
    },
  },
});
export const favoritesActions = slice.actions;
export default slice.reducer;
