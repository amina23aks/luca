import React from "react";
import { it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { Provider } from "react-redux";
import store from "../../store/store";
import { AuthProvider } from "../AuthContext/AuthContext";
import Header from "./Header";
it("closes navigation on Escape and route selection and retains Menu", () => {
  render(
    <MemoryRouter>
      <Provider store={store}>
        <AuthProvider>
          <Header />
        </AuthProvider>
      </Provider>
    </MemoryRouter>,
  );
  const toggle = screen.getByRole("button", { name: "Toggle navigation" });
  fireEvent.click(toggle);
  expect(toggle).toHaveAttribute("aria-expanded", "true");
  fireEvent.keyDown(document, { key: "Escape" });
  expect(toggle).toHaveAttribute("aria-expanded", "false");
  fireEvent.click(toggle);
  fireEvent.click(screen.getByRole("link", { name: "Menu", exact: true }));
  expect(toggle).toHaveAttribute("aria-expanded", "false");
  expect(
    screen.queryByRole("link", { name: "Cart", exact: true }),
  ).not.toBeInTheDocument();
});
