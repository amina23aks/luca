import { configureStore } from "@reduxjs/toolkit";
import cartSlice from "./shopping-cart/cartSlice";
import cartUiSlice from "./shopping-cart/cartUiSlice";
import favoritesReducer from "./favoritesSlice"; // Import the favorites reducer
import { writeStorage } from "../lib/storage";

const store = configureStore({
  reducer: {
    favorites: favoritesReducer, // Add favorites reducer
    cart: cartSlice.reducer,
    cartUi: cartUiSlice.reducer,
  },
});

store.subscribe(() => {
  const { cart, favorites } = store.getState();
  writeStorage(
    "cartItems",
    cart.cartItems.map(({ id, quantity }) => ({ id, quantity })),
  );
  writeStorage(
    "favoriteIds",
    favorites.items.map((p) => p.id),
  );
});
export default store;
