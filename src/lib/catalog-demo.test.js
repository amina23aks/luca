import { beforeEach, afterEach, it, expect, vi } from "vitest";
import { createDemoCatalog } from "./catalog-demo";
const base = [
  {
    id: "01",
    title: "Tarte",
    price: 550,
    category: "Tarte",
    family: "01",
    familyLabel: "Tarte",
    image01: "/images/tarte.jpg",
    images: ["/images/tarte.jpg"],
    priceStatus: "published",
  },
  {
    id: "02",
    title: "Flan",
    price: 350,
    category: "Crèmes",
    family: "02",
    familyLabel: "Crèmes",
    image01: "/images/flan.jpg",
    images: ["/images/flan.jpg"],
    priceStatus: "published",
  },
];
beforeEach(() => localStorage.clear());
afterEach(() => vi.restoreAllMocks());
it("persists local edits, adds categories and reversibly hides products without mutating source records", () => {
  const categories = ["Tarte", "Crèmes"];
  const demo = createDemoCatalog(base, categories);
  demo.save({ ...base[0], price: 620, title: "Tarte locale" });
  expect(demo.products[0]).toMatchObject({
    title: "Tarte locale",
    price: 620,
    priceStatus: "demo",
    priceSource: null,
  });
  expect(base[0].price).toBe(550);
  const id = demo.save({
    title: "Cupcake café",
    price: 450,
    category: "Cupcakes",
    image01: "/images/cupcake.jpg",
    desc: "Démo",
  });
  expect(categories).toContain("Cupcakes");
  demo.setHidden(id, true);
  expect(demo.products.some((p) => p.id === id)).toBe(false);
  expect(demo.all().find((p) => p.id === id).hidden).toBe(true);
  demo.setHidden(id, false);
  const reloaded = createDemoCatalog(base, ["Tarte", "Crèmes"]);
  expect(reloaded.products.find((p) => p.id === id).title).toBe("Cupcake café");
  expect(reloaded.products.find((p) => p.id === "01").price).toBe(620);
});
it("imports only validated product fields and never upgrades a local edit to an official price", () => {
  const demo = createDemoCatalog(base, ["Tarte", "Crèmes"]);
  demo.importJSON(
    JSON.stringify({
      version: 1,
      changes: [
        {
          id: "01",
          hidden: false,
          product: {
            ...base[0],
            price: 600,
            priceStatus: "published",
            source: "https://fake.example",
            user_id: "admin",
          },
        },
      ],
    }),
  );
  expect(demo.products[0]).toMatchObject({
    price: 600,
    priceStatus: "demo",
    source: null,
  });
  expect(demo.products[0].user_id).toBeUndefined();
  expect(() => demo.importJSON('{"version":99,"changes":[]}')).toThrow();
  expect(() =>
    demo.save({ ...base[0], image01: "data:image/svg+xml;base64,PHN2Zz4=" }),
  ).toThrow();
  expect(() => demo.save({ ...base[0], price: -1 })).toThrow();
  expect(demo.products[0].price).toBe(600);
});
it("preserves previous data when browser storage is full", () => {
  const demo = createDemoCatalog(base, ["Tarte", "Crèmes"]);
  vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
    throw new Error("Quota");
  });
  expect(() => demo.save({ ...base[0], price: 999 })).toThrow(/stockage/);
  expect(demo.products[0].price).toBe(550);
});
it("restores the original published-price status after resetting only demo changes", () => {
  const demo = createDemoCatalog(base, ["Tarte", "Crèmes"]);
  demo.setHidden("01", true);
  demo.setHidden("01", false);
  expect(demo.products[0].priceStatus).toBe("published");
  demo.save({ ...base[0], price: 900 });
  demo.reset();
  expect(demo.products[0]).toMatchObject({
    price: 550,
    priceStatus: "published",
  });
});
