import source from "../assets/data/products.json";
import refresh from "../assets/data/menu-refresh.json";
import { createDemoCatalog } from "./catalog-demo";
export const aliases = { 21: "11", 35: "17", 36: "06", 38: "16" };
export const categories = [
  "Gros-modèles",
  "Tarte",
  "Viennoiserie",
  "Entremets",
  "Macarons",
  "Crèmes pâtissières",
];
export const collectionLabels = {
  "tartes-classiques": "Tartes classiques",
  "tartes-pistache": "Tartes à la pistache",
  "tartes-framboise": "Tartes à la framboise",
  "tartes-mystere": "Tartes mystère",
  macarons: "Gros macarons",
  cheesecakes: "Cheesecakes",
  "entremets-chocolat": "Entremets au chocolat",
};
function family(p) {
  if (["07", "08"].includes(p.id)) return "tartes-classiques";
  if (["09", "18", "47"].includes(p.id)) return "tartes-pistache";
  if (["19", "23"].includes(p.id)) return "tartes-framboise";
  if (["02", "03", "04", "48"].includes(p.id)) return "tartes-mystere";
  if (["27", "28"].includes(p.id)) return "macarons";
  if (["31", "32"].includes(p.id)) return "cheesecakes";
  if (["33", "41", "44"].includes(p.id)) return "entremets-chocolat";
  return p.id;
}
export const baseProducts = [
  ...source.filter((p) => !aliases[p.id] && p.id !== "37"),
  ...refresh.additions,
]
  .map((p) => {
    const update = refresh.overrides[p.id] || {};
    const item = { ...p, ...update };
    item.family = family(item);
    return {
      ...item,
      images: [item.image01],
      familyLabel: collectionLabels[item.family] || item.category,
      priceStatus: item.source
        ? "published"
        : item.estimate
          ? "estimated"
          : "prototype",
      originalPrototypePrice: !item.source && item.estimate ? p.price : null,
      priceSource: item.source || null,
      priceCheckedAt: item.source ? refresh.checkedAt : null,
    };
  })
  .sort(
    (a, b) =>
      categories.indexOf(a.category) - categories.indexOf(b.category) ||
      a.family.localeCompare(b.family, "fr"),
  );
const demo = createDemoCatalog(baseProducts, categories);
export const products = demo.products;
export const subscribeCatalog = demo.subscribe;
export const getCatalogSnapshot = demo.getSnapshot;
export const getAdminProducts = demo.all;
export const saveDemoProduct = demo.save;
export const setDemoProductHidden = demo.setHidden;
export const resetDemoCatalog = demo.reset;
export const exportDemoCatalog = demo.exportJSON;
export const importDemoCatalog = demo.importJSON;
export const findProduct = (id) =>
  products.find((p) => p.id === (aliases[String(id)] || String(id)));
export const variantsFor = (p) =>
  p
    ? products.filter(
        (other) => other.family === p.family && other.category === p.category,
      )
    : [];
export const relatedFor = (p) => {
  if (!p) return [];
  const sameCategory = products.filter(
    (other) => other.category === p.category && other.id !== p.id,
  );
  const sameCollection = sameCategory.filter(
    (other) => other.family === p.family,
  );
  return (sameCollection.length ? sameCollection : sameCategory).slice(0, 4);
};
export const formatPrice = (value) =>
  `${new Intl.NumberFormat("fr-DZ").format(value)} DA`;
export const priceLabel = (p) =>
  p.priceStatus === "demo"
    ? "Tarif démo local · non confirmé"
    : p.priceStatus === "published"
      ? "Prix publié · à confirmer en boutique"
      : p.priceStatus === "estimated"
        ? "Estimation · non confirmée"
        : "Tarif prototype · non confirmé";
export default products;
