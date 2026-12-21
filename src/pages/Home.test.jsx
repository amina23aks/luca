import React from "react";
import { it, expect } from "vitest";
import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { Provider } from "react-redux";
import store from "../store/store";
import { AuthProvider } from "../components/AuthContext/AuthContext";
import Header from "../components/Header/Header";
import Home from "./Home";
it("preserves the original homepage and English navigation, removes only the Cart link", () => {
  const { container } = render(
    <MemoryRouter>
      <Provider store={store}>
        <AuthProvider>
          <Header />
          <Home />
        </AuthProvider>
      </Provider>
    </MemoryRouter>,
  );
  const navigation = within(container.querySelector(".menu"));
  expect(navigation.getAllByRole("link").map((a) => a.textContent)).toEqual([
    "Home",
    "About",
    "Menu",
    "Contact",
  ]);
  expect(
    navigation.getByRole("link", { name: "Menu", exact: true }),
  ).toHaveAttribute("href", "/Menu");
  expect(
    navigation.queryByRole("link", { name: "Cart", exact: true }),
  ).not.toBeInTheDocument();
  expect(
    screen.getByRole("button", { name: "Open cart, 0 items" }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: /Découvrez nos délices artisanaux/ }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: "Explore Our Categories" }),
  ).toBeInTheDocument();
  expect(container.querySelector('img[src*="chocolate-creation"]')).toBeNull();
  expect(screen.queryByText("Paiement 100% sécurisé")).not.toBeInTheDocument();
  expect(screen.getByText("Livraison disponible")).toBeInTheDocument();
  expect(container.querySelector('.home-hero a[href="/About"]')).toBeNull();
  expect(container.querySelector(".home-hero img").src).toContain(
    "res.cloudinary.com/dxiwd3umo/image/upload/",
  );
  expect(screen.queryByRole("img", { name: "avatar" })).not.toBeInTheDocument();
  expect(screen.getAllByText("Abdelkader. B")[0]).toBeInTheDocument();
  expect(screen.queryByText("Une pause chocolatée")).not.toBeInTheDocument();
});

it("offers a small varied menu instead of the tarts-only section", () => {
  render(
    <MemoryRouter>
      <Provider store={store}>
        <Home />
      </Provider>
    </MemoryRouter>,
  );
  const menu = screen.getByRole("region", { name: "Un aperçu du menu" });
  expect(
    within(menu).getAllByRole("button", { name: /^Add to cart:/ }),
  ).toHaveLength(8);
  expect(
    within(menu).getByText("Tarte Pistache Chocolat au Lait"),
  ).toBeInTheDocument();
  expect(within(menu).getByText("Entremet Trianon")).toBeInTheDocument();
  expect(
    within(menu).getByText("Flan Vanille de Madagascar"),
  ).toBeInTheDocument();
  expect(within(menu).getByText("Croissant")).toBeInTheDocument();
  expect(
    screen.queryByRole("heading", { name: "Tartes", exact: true }),
  ).not.toBeInTheDocument();
  expect(
    within(menu).getByRole("link", { name: /Voir tout le menu/ }),
  ).toHaveAttribute("href", "/Menu");
});
