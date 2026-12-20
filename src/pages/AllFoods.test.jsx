import React from "react";
import { it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { Provider } from "react-redux";
import store from "../store/store";
import AllFoods from "./AllFoods";
it("keeps original menu filters and resets pagination before switching categories", () => {
  render(
    <MemoryRouter>
      <Provider store={store}>
        <AllFoods />
      </Provider>
    </MemoryRouter>,
  );
  fireEvent.click(screen.getByRole("button", { name: "Page 3" }));
  fireEvent.click(screen.getByRole("button", { name: "Tarte", exact: true }));
  expect(
    screen.getAllByRole("link", {
      name: "Tarte citron meringuée",
      exact: true,
    })[0],
  ).toBeInTheDocument();
  expect(
    screen.queryByRole("link", { name: "Croissant", exact: true }),
  ).not.toBeInTheDocument();
  fireEvent.change(screen.getByRole("textbox", { name: "Search menu" }), {
    target: { value: "not-a-real-product" },
  });
  expect(
    screen.getByText("No products match your search."),
  ).toBeInTheDocument();
});
