import React from "react";
import { beforeEach, afterEach, it, expect } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import AdminDemo from "./AdminDemo";
import {
  products,
  findProduct,
  resetDemoCatalog,
  saveDemoProduct,
  setDemoProductHidden,
} from "../lib/catalog";
import store from "../store/store";
import { cartActions } from "../store/shopping-cart/cartSlice";
beforeEach(() => {
  resetDemoCatalog();
  store.dispatch(cartActions.clearCart());
});
afterEach(() => {
  resetDemoCatalog();
  store.dispatch(cartActions.clearCart());
});
it("imports a local photo and adds, hides and restores a product in the live demo catalogue", async () => {
  render(
    <MemoryRouter>
      <AdminDemo />
    </MemoryRouter>,
  );
  expect(
    screen.getByText(/Administration de démonstration/),
  ).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText("Nom du produit"), {
    target: { value: "Création de test café" },
  });
  fireEvent.change(screen.getByLabelText("Prix démo (DA)"), {
    target: { value: "480" },
  });
  fireEvent.change(screen.getByLabelText("Catégorie"), {
    target: { value: "__new" },
  });
  fireEvent.change(screen.getByLabelText("Nouvelle catégorie"), {
    target: { value: "Cupcakes" },
  });
  fireEvent.change(screen.getByLabelText(/Collection/), {
    target: { value: "Café" },
  });
  const bytes = Uint8Array.from(
    atob(
      "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jGNsAAAAASUVORK5CYII=",
    ),
    (c) => c.charCodeAt(0),
  );
  fireEvent.change(screen.getByLabelText("Importer une photo"), {
    target: { files: [new File([bytes], "test.png", { type: "image/png" })] },
  });
  await screen.findByRole("img", { name: "Aperçu de la photo du produit" });
  fireEvent.click(screen.getByRole("button", { name: "Ajouter au menu" }));
  await waitFor(() =>
    expect(
      products.find((p) => p.title === "Création de test café"),
    ).toBeDefined(),
  );
  const id = products.find((p) => p.title === "Création de test café").id;
  expect(findProduct(id).category).toBe("Cupcakes");
  expect(findProduct(id).family).toMatch(/cafe$/);
  expect(findProduct(id).image01).toMatch(/^data:image\/png;base64,/);
  fireEvent.click(
    screen.getByRole("button", { name: "Masquer Création de test café" }),
  );
  expect(findProduct(id)).toBeUndefined();
  fireEvent.click(
    screen.getByRole("button", { name: "Restaurer Création de test café" }),
  );
  expect(findProduct(id).price).toBe(480);
});
it("reprices the cart after a product edit and removes a hidden item from checkout", () => {
  store.dispatch(cartActions.addItem({ id: "09" }));
  store.dispatch(cartActions.addItem({ id: "09" }));
  expect(store.getState().cart.totalAmount).toBe(1400);
  saveDemoProduct({
    ...findProduct("09"),
    price: 760,
    title: "Pistache locale",
  });
  expect(store.getState().cart.cartItems[0]).toMatchObject({
    title: "Pistache locale",
    price: 760,
    quantity: 2,
  });
  expect(store.getState().cart.totalAmount).toBe(1520);
  setDemoProductHidden("09", true);
  expect(store.getState().cart.cartItems).toHaveLength(0);
});

it("paginates the catalogue and returns to its first page after searching", () => {
  render(
    <MemoryRouter>
      <AdminDemo />
    </MemoryRouter>,
  );
  expect(screen.getByRole("button", { name: "Précédent" })).toBeDisabled();
  fireEvent.click(screen.getByRole("button", { name: "Suivant" }));
  expect(screen.getByRole("button", { name: "Précédent" })).toBeEnabled();
  fireEvent.change(
    screen.getByRole("textbox", { name: "Rechercher un produit" }),
    { target: { value: "Flan" } },
  );
  expect(screen.getByRole("button", { name: "Précédent" })).toBeDisabled();
  expect(
    screen.getByRole("button", { name: "Modifier Flan Vanille de Madagascar" }),
  ).toBeInTheDocument();
});
