import { configureStore } from "@reduxjs/toolkit";
import cartSlice, { cartActions } from "./shopping-cart/cartSlice";
import cartUiSlice from "./shopping-cart/cartUiSlice";
import favoritesReducer, { favoritesActions } from "./favoritesSlice"; // Import the favorites reducer
import { writeStorage } from "../lib/storage";
import { subscribeCatalog } from "../lib/catalog";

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
subscribeCatalog(() => {
  store.dispatch(cartActions.refreshCatalog());
  store.dispatch(favoritesActions.refreshCatalog());
});
export default store;
