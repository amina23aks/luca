import React from "react";
import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import FoodDetails from "./FoodDetails";
import cart from "../store/shopping-cart/cartSlice";
import favorites from "../store/favoritesSlice";
import { AuthProvider } from "../components/AuthContext/AuthContext";
function mount(path) {
  const store = configureStore({ reducer: { cart: cart.reducer, favorites } });
  render(
    <MemoryRouter initialEntries={[path]}>
      <Provider store={store}>
        <AuthProvider>
          <Routes>
            <Route path="/foods/:id" element={<FoodDetails />} />
          </Routes>
        </AuthProvider>
      </Provider>
    </MemoryRouter>,
  );
  return store;
}
describe("product variant journey", () => {
  it("changes the complete identity and adds the selected flavour to the basket", () => {
    const store = mount("/foods/09");
    fireEvent.click(
      screen.getByRole("link", { name: "Tarte framboise passion, 150 DA" }),
    );
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Tarte framboise passion",
    );
    expect(
      screen.getByRole("img", { name: "Tarte framboise passion" }),
    ).toHaveAttribute("src", "/images/product_2.7.jpg");
    fireEvent.click(
      screen.getByRole("button", { name: "Add to Cart", exact: true }),
    );
    expect(store.getState().cart.cartItems[0]).toMatchObject({
      id: "19",
      title: "Tarte framboise passion",
      price: 150,
      image01: "/images/product_2.7.jpg",
    });
  });
  it("renders a useful state for unknown products", () => {
    mount("/foods/nope");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Product not found",
    );
  });
});
