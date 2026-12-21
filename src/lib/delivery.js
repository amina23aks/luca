// Address options are not a promise of delivery coverage.
// Codes 59–69: Journal officiel 58, 12 August 2026, annex p.9.
const names = [
  "Adrar",
  "Chlef",
  "Laghouat",
  "Oum El Bouaghi",
  "Batna",
  "Béjaïa",
  "Biskra",
  "Béchar",
  "Blida",
  "Bouira",
  "Tamanrasset",
  "Tébessa",
  "Tlemcen",
  "Tiaret",
  "Tizi Ouzou",
  "Alger",
  "Djelfa",
  "Jijel",
  "Sétif",
  "Saïda",
  "Skikda",
  "Sidi Bel Abbès",
  "Annaba",
  "Guelma",
  "Constantine",
  "Médéa",
  "Mostaganem",
  "M’Sila",
  "Mascara",
  "Ouargla",
  "Oran",
  "El Bayadh",
  "Illizi",
  "Bordj Bou Arréridj",
  "Boumerdès",
  "El Tarf",
  "Tindouf",
  "Tissemsilt",
  "El Oued",
  "Khenchela",
  "Souk Ahras",
  "Tipaza",
  "Mila",
  "Aïn Defla",
  "Naâma",
  "Aïn Témouchent",
  "Ghardaïa",
  "Relizane",
  "Timimoun",
  "Bordj Badji Mokhtar",
  "Ouled Djellal",
  "Béni Abbès",
  "In Salah",
  "In Guezzam",
  "Touggourt",
  "Djanet",
  "El M’Ghair",
  "El Meniaa",
  "Aflou",
  "Barika",
  "El Kantara",
  "Bir El Ater",
  "El Aricha",
  "Ksar Chellala",
  "Aïn Ouessara",
  "Messaad",
  "Ksar El Boukhari",
  "Bou Saâda",
  "El Abiodh Sidi Cheikh",
];
export const wilayas = names.map((name, i) => ({
  code: String(i + 1).padStart(2, "0"),
  name,
}));
// Owner-requested placeholder fees for this frontend prototype, not shop quotes.
// Keep them deterministic: totals must never change randomly between renders.
export const deliveryRates = Object.fromEntries(
  wilayas.map(({ code }) => [
    code,
    code === "16" ? 400 : ["09", "35", "42"].includes(code) ? 600 : 800,
  ]),
);
export function deliveryQuote(mode, wilaya, rates = deliveryRates) {
  if (mode === "pickup") return 0;
  if (mode !== "delivery" || !wilayas.some((w) => w.code === wilaya))
    return null;
  const rate = rates[wilaya];
  return typeof rate === "number" && Number.isFinite(rate) && rate >= 0
    ? rate
    : null;
}
export function orderTotals(items, shipping) {
  const subtotal = items.reduce((n, p) => n + p.price * p.quantity, 0);
  return {
    subtotal,
    shipping,
    total: shipping === null ? null : subtotal + shipping,
  };
}
