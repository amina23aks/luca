import { it, expect, vi } from "vitest";
import { readStorage, writeStorage } from "./storage";
it("recovers from malformed or unavailable storage", () => {
  localStorage.setItem("broken", "{");
  expect(readStorage("broken", [])).toEqual([]);
  const spy = vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
    throw new Error("blocked");
  });
  expect(() => writeStorage("x", [])).not.toThrow();
  spy.mockRestore();
});
