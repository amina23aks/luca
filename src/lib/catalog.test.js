import { describe, it, expect } from "vitest";
import {
  products,
  findProduct,
  variantsFor,
  relatedFor,
  priceLabel,
} from "./catalog";
describe("catalogue identity", () => {
  it("preserves every old URL through canonical records", () => {
    for (let i = 1; i <= 40; i++) {
      if (i === 37) continue;
      expect(findProduct(String(i).padStart(2, "0"))).toBeDefined();
    }
  });
  it("does not reuse other pastries as alternate photo angles", () => {
    for (const p of products) expect(p.images).toEqual([p.image01]);
  });
  it("groups tart flavours in their pastry collections", () => {
    expect(variantsFor(findProduct("09")).map((p) => p.id)).toEqual([
      "09",
      "18",
      "47",
    ]);
    expect(variantsFor(findProduct("19")).map((p) => p.id)).toEqual([
      "19",
      "23",
    ]);
    expect(variantsFor(findProduct("07")).map((p) => p.id)).toEqual([
      "07",
      "08",
    ]);
    expect(variantsFor(findProduct("02")).map((p) => p.id)).toEqual([
      "02",
      "03",
      "04",
      "48",
    ]);
    for (const id of ["02", "03", "04"])
      expect(findProduct(id).category).toBe("Tarte");
  });
  it("excludes the current product and unrelated categories from recommendations", () => {
    expect(relatedFor(findProduct("19")).map((p) => p.id)).toEqual(["23"]);
    for (const p of products)
      for (const other of relatedFor(p)) {
        expect(other.id).not.toBe(p.id);
        expect(other.category).toBe(p.category);
      }
  });
  it("hides an unverified photo/product match and handles unknown URLs", () => {
    expect(findProduct("37")).toBeUndefined();
    expect(findProduct("wrong")).toBeUndefined();
  });
});

it("distinguishes estimates from published prices and preserves the old raw price", () => {
  expect(findProduct("09")).toMatchObject({
    price: 700,
    priceStatus: "published",
  });
  expect(findProduct("19")).toMatchObject({
    price: 600,
    priceStatus: "estimated",
    originalPrototypePrice: 150,
  });
  expect(priceLabel(findProduct("19"))).toBe("Estimation · non confirmée");
  for (const product of products.filter((p) => p.priceStatus === "estimated")) {
    expect(product.priceSource).toBeNull();
    expect(product.estimate.source).toMatch(/^https:/);
    expect(product.price).toBeGreaterThanOrEqual(product.estimate.range[0]);
    expect(product.price).toBeLessThanOrEqual(product.estimate.range[1]);
  }
  expect(findProduct("01").priceStatus).toBe("prototype");
});
