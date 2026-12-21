import { describe, it, expect } from "vitest";
import cartSlice, {
  cartActions,
  hydrateCart,
  calculateCart,
} from "./cartSlice";
const empty = () => calculateCart([]);
describe("basket integrity", () => {
  it("uses the catalogue rather than supplied prices or names", () => {
    const s = cartSlice.reducer(
      empty(),
      cartActions.addItem({ id: "09", price: -100, title: "Wrong" }),
    );
    expect(s.cartItems[0].title).toBe("Tarte Pistache Fleur d'Oranger");
    expect(s.totalAmount).toBe(700);
  });
  it("ignores unknown products and removal of a missing item", () => {
    expect(
      cartSlice.reducer(empty(), cartActions.addItem({ id: "bad" })),
    ).toEqual(empty());
    expect(cartSlice.reducer(empty(), cartActions.removeItem("09"))).toEqual(
      empty(),
    );
  });
  it("updates quantity and totals together, removes the last unit", () => {
    let s = cartSlice.reducer(empty(), cartActions.addItem({ id: "09" }));
    s = cartSlice.reducer(s, cartActions.addItem({ id: "09" }));
    expect(s.totalAmount).toBe(1400);
    expect(s.totalQuantity).toBe(2);
    s = cartSlice.reducer(s, cartActions.removeItem("09"));
    expect(s.totalAmount).toBe(700);
    s = cartSlice.reducer(s, cartActions.removeItem("09"));
    expect(s).toEqual(empty());
  });
  it("bounds quantities and revalidates persisted items", () => {
    const items = hydrateCart([
      { id: "09", quantity: 1000, price: 1 },
      { id: "09", quantity: 2 },
      { id: "bad", quantity: 2 },
      { id: "02", quantity: -2 },
      null,
    ]);
    expect(items).toHaveLength(1);
    expect(items[0].quantity).toBe(99);
    expect(items[0].price).toBe(700);
    expect(hydrateCart({ broken: true })).toEqual([]);
  });
  it("deletes all units without a negative subtotal", () => {
    let s = cartSlice.reducer(empty(), cartActions.addItem({ id: "07" }));
    s = cartSlice.reducer(s, cartActions.deleteItem("07"));
    s = cartSlice.reducer(s, cartActions.deleteItem("07"));
    expect(s).toEqual(empty());
  });
});
