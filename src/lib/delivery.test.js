import { it, expect } from "vitest";
import { wilayas, deliveryQuote, orderTotals } from "./delivery";
it("never turns an unknown delivery fee into free shipping", () => {
  expect(deliveryQuote("delivery", "16")).toBeNull();
  expect(deliveryQuote("delivery", "99", { 99: 200 })).toBeNull();
  for (const bad of [-10, NaN, Infinity, "300", undefined])
    expect(deliveryQuote("delivery", "16", { 16: bad })).toBeNull();
  expect(deliveryQuote("delivery", "16", { 16: 0 })).toBe(0);
  expect(deliveryQuote("delivery", "16", { 16: 350 })).toBe(350);
  expect(orderTotals([{ price: 700, quantity: 2 }], null)).toEqual({
    subtotal: 1400,
    shipping: null,
    total: null,
  });
  expect(
    orderTotals([{ price: 700, quantity: 2 }], deliveryQuote("pickup", "")),
  ).toEqual({ subtotal: 1400, shipping: 0, total: 1400 });
});
it("offers every current wilaya with unique codes, including the newer codes", () => {
  expect(wilayas).toHaveLength(69);
  expect(new Set(wilayas.map((w) => w.code)).size).toBe(69);
  expect(wilayas.find((w) => w.code === "16").name).toBe("Alger");
  expect(wilayas.find((w) => w.code === "69").name).toBe(
    "El Abiodh Sidi Cheikh",
  );
});
