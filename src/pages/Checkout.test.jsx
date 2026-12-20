import React from "react";
import { it, expect } from "vitest";
import { render, screen, within, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import cart, {
  cartActions,
  calculateCart,
} from "../store/shopping-cart/cartSlice";
import Checkout from "./Checkout";
function mount(ids = []) {
  const store = configureStore({
    reducer: { cart: cart.reducer },
    preloadedState: { cart: calculateCart([]) },
  });
  for (const id of ids) store.dispatch(cartActions.addItem({ id }));
  render(
    <MemoryRouter>
      <Provider store={store}>
        <Checkout />
      </Provider>
    </MemoryRouter>,
  );
  return store;
}
it("shows selected product identity and updates the subtotal without inventing shipping", () => {
  mount(["09"]);
  const summary = screen.getByRole("complementary", { name: "Your selection" });
  expect(
    within(summary).getByRole("img", {
      name: "Tarte Pistache Fleur d'Oranger",
    }),
  ).toHaveAttribute("src", "/images/product_2.6.jpg");
  expect(within(summary).getByText("À confirmer")).toBeInTheDocument();
  fireEvent.change(screen.getByRole("combobox", { name: "Wilaya" }), {
    target: { value: "16" },
  });
  expect(within(summary).getByText("À confirmer")).toBeInTheDocument();
  fireEvent.click(
    screen.getByRole("button", {
      name: "Increase Tarte Pistache Fleur d'Oranger",
    }),
  );
  expect(
    summary.textContent.replaceAll("\u202f", " ").replaceAll("\u00a0", " "),
  ).toContain("1 400 DA");
  fireEvent.click(screen.getByRole("radio", { name: /Pickup/ }));
  expect(within(summary).queryByText("À confirmer")).not.toBeInTheDocument();
  expect(within(summary).getByText("0 DA")).toBeInTheDocument();
});
it("keeps prototype prices explicit and handles removing the final item", () => {
  mount(["19"]);
  expect(
    screen.getByText("Tarif prototype · non confirmé"),
  ).toBeInTheDocument();
  fireEvent.click(
    screen.getByRole("button", { name: "Decrease Tarte framboise passion" }),
  );
  expect(
    screen.getByRole("heading", { name: "Your bag is empty" }),
  ).toBeInTheDocument();
  expect(
    screen.queryByRole("button", { name: /Review demo order/ }),
  ).not.toBeInTheDocument();
});
