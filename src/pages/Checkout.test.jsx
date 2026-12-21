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
it("shows selected product identity and includes explicit demo shipping in the estimate", () => {
  mount(["09"]);
  const summary = screen.getByRole("complementary", { name: "Your selection" });
  expect(
    screen.queryByRole("combobox", { name: "Country" }),
  ).not.toBeInTheDocument();
  expect(
    within(summary).getByRole("img", {
      name: "Tarte Pistache Fleur d'Oranger",
    }),
  ).toHaveAttribute("src", "/images/product_2.6.jpg");
  expect(within(summary).getByText("À confirmer")).toBeInTheDocument();
  fireEvent.change(screen.getByRole("combobox", { name: "Wilaya" }), {
    target: { value: "16" },
  });
  expect(within(summary).getByText("400 DA")).toBeInTheDocument();
  expect(
    within(summary).getByText(/temporary delivery estimate/),
  ).toBeInTheDocument();
  fireEvent.click(
    screen.getByRole("button", {
      name: "Increase Tarte Pistache Fleur d'Oranger",
    }),
  );
  expect(
    summary.textContent.replaceAll("\u202f", " ").replaceAll("\u00a0", " "),
  ).toContain("1 400 DA");
  expect(
    summary
      .querySelector(".checkout-grand-total strong")
      .textContent.replaceAll("\u202f", " ")
      .replaceAll("\u00a0", " "),
  ).toBe("1 800 DA");
  fireEvent.change(screen.getByRole("combobox", { name: "Wilaya" }), {
    target: { value: "09" },
  });
  expect(within(summary).getByText("600 DA")).toBeInTheDocument();
  expect(
    summary
      .querySelector(".checkout-grand-total strong")
      .textContent.replaceAll("\u202f", " ")
      .replaceAll("\u00a0", " "),
  ).toBe("2 000 DA");
  fireEvent.click(screen.getByRole("radio", { name: /Pickup/ }));
  expect(within(summary).queryByText("À confirmer")).not.toBeInTheDocument();
  expect(within(summary).getByText("0 DA")).toBeInTheDocument();
});
it("keeps estimated prices explicit and handles removing the final item", () => {
  mount(["19"]);
  expect(screen.getByText("Estimation · non confirmée")).toBeInTheDocument();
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
