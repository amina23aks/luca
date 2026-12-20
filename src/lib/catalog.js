import source from "../assets/data/products.json";

// Duplicate records stay in source for owner review; aliases preserve old URLs.
export const aliases = { 21: "11", 35: "17", 36: "06", 38: "16" };
export const products = source
  .filter((p) => !aliases[p.id] && p.id !== "37")
  .map((p) => ({
    ...p,
    // Legacy image02/image03 are different products, not alternative angles.
    images: [p.image01],
    category: ["02", "03", "04"].includes(p.id) ? "Gros-modèles" : p.category,
    family: ["07", "08", "09", "18", "19", "23"].includes(p.id)
      ? "tartes-individuelles"
      : ["02", "03", "04"].includes(p.id)
        ? "tartes-mystere"
        : ["27", "28"].includes(p.id)
          ? "macarons"
          : ["31", "32"].includes(p.id)
            ? "cheesecakes"
            : p.id,
  }));
export const findProduct = (id) =>
  products.find((p) => p.id === (aliases[String(id)] || String(id)));
export const variantsFor = (product) =>
  product
    ? products.filter(
        (p) => p.family === product.family && p.category === product.category,
      )
    : [];
export const relatedFor = (product) =>
  product
    ? products
        .filter((p) => p.category === product.category && p.id !== product.id)
        .slice(0, 4)
    : [];
export const formatPrice = (value) =>
  `${new Intl.NumberFormat("fr-DZ").format(value)} DA`;
export default products;
