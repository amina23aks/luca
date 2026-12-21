import { it, expect } from "vitest";
import { wilayas, deliveryRates, deliveryQuote, orderTotals } from "./delivery";
it("never turns an unknown delivery fee into free shipping", () => {
  expect(deliveryQuote("delivery", "16", {})).toBeNull();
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
it("uses stable owner-requested demo rates and includes them in totals", () => {
  expect(Object.keys(deliveryRates)).toHaveLength(wilayas.length);
  for (const [wilaya, expected] of [
    ["16", 400],
    ["09", 600],
    ["35", 600],
    ["42", 600],
    ["31", 800],
  ]) {
    expect(deliveryQuote("delivery", wilaya)).toBe(expected);
    expect(deliveryQuote("delivery", wilaya)).toBe(expected);
    expect(
      orderTotals(
        [{ price: 700, quantity: 2 }],
        deliveryQuote("delivery", wilaya),
      ).total,
    ).toBe(1400 + expected);
  }
  expect(deliveryQuote("delivery", "")).toBeNull();
  expect(deliveryQuote("pickup", "16")).toBe(0);
});
it("offers every current wilaya with unique codes, including the newer codes", () => {
  expect(wilayas).toHaveLength(69);
  expect(new Set(wilayas.map((w) => w.code)).size).toBe(69);
  expect(wilayas.find((w) => w.code === "16").name).toBe("Alger");
  expect(wilayas.find((w) => w.code === "69").name).toBe(
    "El Abiodh Sidi Cheikh",
  );
});
