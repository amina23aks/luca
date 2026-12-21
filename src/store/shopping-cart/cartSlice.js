import { createSlice } from "@reduxjs/toolkit";
import { findProduct } from "../../lib/catalog";
import { readStorage } from "../../lib/storage";
export function hydrateCart(raw) {
  if (!Array.isArray(raw)) return [];
  const result = [];
  for (const value of raw) {
    const product = findProduct(value?.id);
    if (!product || !Number.isInteger(value.quantity) || value.quantity < 1)
      continue;
    const existing = result.find((p) => p.id === product.id);
    if (existing)
      existing.quantity = Math.min(99, existing.quantity + value.quantity);
    else
      result.push({
        id: product.id,
        title: product.title,
        image01: product.image01,
        price: product.price,
        quantity: Math.min(99, value.quantity),
      });
  }
  return result.map((p) => ({ ...p, totalPrice: p.price * p.quantity }));
}
export function calculateCart(cartItems) {
  return {
    cartItems,
    totalQuantity: cartItems.reduce((n, p) => n + p.quantity, 0),
    totalAmount: cartItems.reduce((n, p) => n + p.price * p.quantity, 0),
  };
}
const cartSlice = createSlice({
  name: "cart",
  initialState: calculateCart(hydrateCart(readStorage("cartItems", []))),
  reducers: {
    addItem(state, { payload }) {
      const product = findProduct(payload?.id);
      if (!product) return;
      const item = state.cartItems.find((p) => p.id === product.id);
      if (item) {
        item.quantity = Math.min(99, item.quantity + 1);
        item.totalPrice = item.price * item.quantity;
      } else
        state.cartItems.push({
          ...product,
          quantity: 1,
          totalPrice: product.price,
        });
      Object.assign(state, calculateCart(state.cartItems));
    },
    removeItem(state, { payload }) {
      const item = state.cartItems.find((p) => p.id === payload);
      if (!item) return;
      if (item.quantity === 1)
        state.cartItems = state.cartItems.filter((p) => p.id !== payload);
      else {
        item.quantity--;
        item.totalPrice = item.quantity * item.price;
      }
      Object.assign(state, calculateCart(state.cartItems));
    },
    deleteItem(state, { payload }) {
      Object.assign(
        state,
        calculateCart(state.cartItems.filter((p) => p.id !== payload)),
      );
    },
    refreshCatalog(state) {
      return calculateCart(hydrateCart(state.cartItems));
    },
    clearCart() {
      return calculateCart([]);
    },
  },
});
export const cartActions = cartSlice.actions;
export default cartSlice;
