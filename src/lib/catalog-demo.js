const STORAGE_KEY = "luca.catalog-demo.v1";
const MAX_RECORDS = 120;
const MAX_CHARS = 3500000;
const MAX_IMAGE_CHARS = 1500000;
const IMAGE_TYPES = /^data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/;
const text = (value, max) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";
function validImage(value) {
  if (typeof value !== "string" || value.length > MAX_IMAGE_CHARS) return false;
  if (value.startsWith("/images/") && !value.includes("..")) return true;
  if (IMAGE_TYPES.test(value)) return true;
  try {
    const url = new URL(value);
    return (
      url.protocol === "https:" &&
      (url.hostname === "tablebeep.com" ||
        (url.hostname === "res.cloudinary.com" &&
          url.pathname.startsWith("/dxiwd3umo/image/upload/")))
    );
  } catch {
    return false;
  }
}
export function createDemoCatalog(baseProducts, categoryList) {
  const baseCategories = [...categoryList];
  const baseIds = new Set(baseProducts.map((p) => p.id));
  const listeners = new Set();
  const products = [];
  let snapshot = { version: 1, changes: [] };
  function sanitizeRecord(record) {
    if (!record || typeof record !== "object" || typeof record.id !== "string")
      throw new Error("Sauvegarde invalide.");
    const id = record.id;
    if (!baseIds.has(id) && !/^demo-[a-zA-Z0-9-]{8,70}$/.test(id))
      throw new Error("Identifiant de produit invalide.");
    if (typeof record.hidden !== "boolean")
      throw new Error("Statut de produit invalide.");
    if (record.product == null) {
      if (!baseIds.has(id))
        throw new Error("Produit de référence introuvable.");
      return { id, hidden: record.hidden, product: null };
    }
    const raw = record.product;
    const title = text(raw.title, 120),
      category = text(raw.category, 40);
    const price = Number(raw.price);
    if (
      !title ||
      !category ||
      !Number.isFinite(price) ||
      price <= 0 ||
      price > 1000000
    )
      throw new Error(
        "Indiquez un nom, une catégorie et un prix valide supérieur à zéro.",
      );
    if (!validImage(raw.image01))
      throw new Error("Importez une photo JPG, PNG ou WebP valide.");
    const familyLabel = text(raw.familyLabel, 80) || category;
    const family = /^[a-zA-Z0-9-]{1,160}$/.test(raw.family || "")
      ? raw.family
      : id;
    return {
      id,
      hidden: record.hidden,
      product: {
        title,
        price: Math.round(price * 100) / 100,
        category,
        desc: text(raw.desc, 800),
        image01: raw.image01,
        family,
        familyLabel,
      },
    };
  }
  function sanitize(value) {
    if (
      value?.version !== 1 ||
      !Array.isArray(value.changes) ||
      value.changes.length > MAX_RECORDS
    )
      throw new Error("Format de sauvegarde non reconnu.");
    const changes = value.changes.map(sanitizeRecord);
    if (new Set(changes.map((p) => p.id)).size !== changes.length)
      throw new Error("Produits en double dans la sauvegarde.");
    return { version: 1, changes };
  }
  function all() {
    const changes = new Map(snapshot.changes.map((p) => [p.id, p]));
    const records = [
      ...baseProducts,
      ...snapshot.changes
        .filter((p) => !baseIds.has(p.id))
        .map((p) => ({ id: p.id })),
    ];
    return records.map((base) => {
      const change = changes.get(base.id);
      if (!change?.product)
        return { ...base, hidden: change?.hidden || false, localEdit: false };
      const item = {
        ...base,
        ...change.product,
        id: base.id,
        hidden: change.hidden,
        localEdit: true,
        priceStatus: "demo",
        priceSource: null,
        priceCheckedAt: null,
        source: null,
        estimate: null,
      };
      item.images = [item.image01];
      return item;
    });
  }
  function apply() {
    const visible = all().filter((p) => !p.hidden);
    const names = [
      ...baseCategories,
      ...new Set(
        visible
          .map((p) => p.category)
          .filter((name) => !baseCategories.includes(name)),
      ),
    ];
    categoryList.splice(0, categoryList.length, ...names);
    visible.sort(
      (a, b) =>
        names.indexOf(a.category) - names.indexOf(b.category) ||
        a.family.localeCompare(b.family, "fr"),
    );
    products.splice(0, products.length, ...visible);
  }
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored && stored.length <= MAX_CHARS)
      snapshot = sanitize(JSON.parse(stored));
  } catch {
    /* A broken or inaccessible demo backup never blocks the storefront. */
  }
  apply();
  function publish(next) {
    const clean = sanitize(next);
    const serialized = JSON.stringify(clean);
    if (serialized.length > MAX_CHARS)
      throw new Error(
        "Stockage local presque plein. Utilisez des photos plus légères ou exportez votre sauvegarde.",
      );
    try {
      localStorage.setItem(STORAGE_KEY, serialized);
    } catch {
      throw new Error(
        "Enregistrement impossible : stockage du navigateur indisponible ou plein. Les changements précédents sont conservés.",
      );
    }
    snapshot = clean;
    apply();
    listeners.forEach((listener) => listener());
  }
  if (typeof window !== "undefined")
    window.addEventListener("storage", (event) => {
      if (event.key !== STORAGE_KEY) return;
      try {
        snapshot = event.newValue
          ? sanitize(JSON.parse(event.newValue))
          : { version: 1, changes: [] };
        apply();
        listeners.forEach((listener) => listener());
      } catch {
        /* Ignore an invalid cross-tab payload. */
      }
    });
  return {
    products,
    all,
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    getSnapshot: () => snapshot,
    save(draft) {
      const id =
        draft.id ||
        "demo-" +
          (globalThis.crypto?.randomUUID?.() ||
            Date.now().toString(36) + Math.random().toString(36).slice(2));
      const record = sanitizeRecord({ id, hidden: false, product: draft });
      publish({
        version: 1,
        changes: [...snapshot.changes.filter((p) => p.id !== id), record],
      });
      return id;
    },
    setHidden(id, hidden) {
      const existing = snapshot.changes.find((p) => p.id === id);
      const record = sanitizeRecord({
        id,
        hidden,
        product: existing?.product || null,
      });
      publish({
        version: 1,
        changes: [...snapshot.changes.filter((p) => p.id !== id), record],
      });
    },
    reset() {
      publish({ version: 1, changes: [] });
    },
    exportJSON: () => JSON.stringify(snapshot, null, 2),
    importJSON(value) {
      if (typeof value !== "string" || value.length > MAX_CHARS)
        throw new Error("Sauvegarde trop volumineuse.");
      let imported;
      try {
        imported = sanitize(JSON.parse(value));
      } catch {
        throw new Error(
          "Sauvegarde JSON invalide. Utilisez un export de cette démo.",
        );
      }
      const merged = new Map(snapshot.changes.map((p) => [p.id, p]));
      for (const record of imported.changes) merged.set(record.id, record);
      publish({ version: 1, changes: [...merged.values()] });
    },
  };
}
