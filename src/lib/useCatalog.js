import { useSyncExternalStore } from "react";
import { products, subscribeCatalog, getCatalogSnapshot } from "./catalog";
export function useCatalog() {
  useSyncExternalStore(
    subscribeCatalog,
    getCatalogSnapshot,
    getCatalogSnapshot,
  );
  return products;
}
