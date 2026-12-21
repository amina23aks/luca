import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useCatalog } from "../lib/useCatalog";
import {
  categories,
  formatPrice,
  getAdminProducts,
  saveDemoProduct,
  setDemoProductHidden,
  resetDemoCatalog,
  exportDemoCatalog,
  importDemoCatalog,
} from "../lib/catalog";
import { readProductImage } from "../lib/product-image";
import "../styles/admin-demo.css";
const emptyDraft = () => ({
  id: "",
  title: "",
  price: "",
  category: "Tarte",
  newCategory: "",
  collection: "",
  desc: "",
  image01: "",
});
const slug = (value) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 65);
function downloadBackup() {
  const blob = new Blob([exportDemoCatalog()], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "luca-catalogue-demo.json";
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
export default function AdminDemo() {
  useCatalog();
  const [draft, setDraft] = useState(emptyDraft),
    [search, setSearch] = useState(""),
    [filter, setFilter] = useState("all"),
    [page, setPage] = useState(0);
  const [notice, setNotice] = useState(""),
    [error, setError] = useState(""),
    [imageBusy, setImageBusy] = useState(false),
    [confirmReset, setConfirmReset] = useState(false);
  const editor = useRef(null),
    photoInput = useRef(null),
    importInput = useRef(null);
  const all = getAdminProducts();
  const visible = all.filter((p) => !p.hidden);
  const rows = all.filter(
    (p) =>
      (filter === "all" || (filter === "hidden" ? p.hidden : !p.hidden)) &&
      (p.title + " " + p.category).toLowerCase().includes(search.toLowerCase()),
  );
  const pageSize = 8;
  const pageCount = Math.max(1, Math.ceil(rows.length / pageSize));
  const currentPage = Math.min(page, pageCount - 1);
  const pageRows = rows.slice(
    currentPage * pageSize,
    (currentPage + 1) * pageSize,
  );
  const categoryOptions = [
    ...new Set([...categories, ...all.map((p) => p.category)]),
  ];
  const chosenCategory =
    draft.category === "__new" ? draft.newCategory.trim() : draft.category;
  const collections = [
    ...new Set(
      all
        .filter((p) => p.category === chosenCategory && p.family !== p.id)
        .map((p) => p.familyLabel),
    ),
  ];
  const change = (event) =>
    setDraft((value) => ({
      ...value,
      [event.target.name]: event.target.value,
    }));
  function run(action, message) {
    setError("");
    setNotice("");
    try {
      action();
      setNotice(message);
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  }
  function edit(product) {
    setDraft({
      id: product.id,
      title: product.title,
      price: String(product.price),
      category: product.category,
      newCategory: "",
      collection: product.family === product.id ? "" : product.familyLabel,
      desc: product.desc || "",
      image01: product.image01,
    });
    setError("");
    setNotice("");
    editor.current?.focus();
  }
  function save(event) {
    event.preventDefault();
    const collection = draft.collection.trim();
    const existingFamily = all.find(
      (p) =>
        p.category === chosenCategory &&
        p.familyLabel.toLowerCase() === collection.toLowerCase() &&
        p.family !== p.id,
    );
    const family = collection
      ? existingFamily?.family ||
        "demo-family-" + slug(chosenCategory) + "-" + slug(collection)
      : draft.id || "";
    const okay = run(
      () =>
        saveDemoProduct({
          ...draft,
          category: chosenCategory,
          family,
          familyLabel: collection || chosenCategory,
        }),
      draft.id
        ? "Produit modifié. Le menu et le panier utilisent les nouvelles informations."
        : "Produit ajouté au menu de cette démo.",
    );
    if (okay) {
      setSearch(draft.title);
      setFilter("all");
      setPage(0);
      setDraft(emptyDraft());
      if (photoInput.current) photoInput.current.value = "";
    }
  }
  async function photo(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    setError("");
    setImageBusy(true);
    try {
      const image01 = await readProductImage(file);
      setDraft((value) => ({ ...value, image01 }));
    } catch (err) {
      setError(err.message);
      event.target.value = "";
    } finally {
      setImageBusy(false);
    }
  }
  async function importBackup(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.size > 3500000) {
      setError("Sauvegarde trop volumineuse.");
      event.target.value = "";
      return;
    }
    try {
      const content = await file.text();
      run(
        () => importDemoCatalog(content),
        "Sauvegarde importée. Les produits de même identifiant ont été mis à jour.",
      );
    } catch {
      setError("Lecture de la sauvegarde impossible.");
    }
    event.target.value = "";
  }
  return (
    <section className="admin-demo-page">
      <div className="admin-demo-shell">
        <aside className="admin-demo-sidebar">
          <Link className="admin-demo-brand" to="/home">
            Luca Castello<span>Atelier · Démo locale</span>
          </Link>
          <a className="admin-sidebar-active" href="#admin-catalogue">
            <i className="ri-cake-3-line" aria-hidden="true" /> Catalogue
          </a>
          <Link to="/Menu">
            <i className="ri-external-link-line" aria-hidden="true" /> Voir le
            menu
          </Link>
          <div className="admin-sidebar-note">
            <strong>Un espace pour essayer.</strong>
            <p>
              Ajoutez une création, ajustez sa photo et retrouvez-la dans le
              menu.
            </p>
          </div>
        </aside>
        <div className="admin-demo-main">
          <div className="admin-demo-heading">
            <div>
              <span className="admin-eyebrow">Gestion du catalogue</span>
              <h1>Les créations de la maison.</h1>
              <p>Un petit atelier pour organiser vos pâtisseries.</p>
            </div>
            <button
              type="button"
              className="admin-primary"
              onClick={() => {
                setDraft(emptyDraft());
                setError("");
                editor.current?.focus();
              }}
            >
              + Nouveau produit
            </button>
          </div>
          <div className="admin-demo-banner">
            <i className="ri-information-line" aria-hidden="true" />
            <p>
              <strong>Administration de démonstration · accès libre.</strong>{" "}
              Vos modifications et photos restent dans ce navigateur, sur cette
              adresse. Elles ne modifient ni GitHub ni le site des autres
              visiteurs. Aucun compte administrateur réel, aucune commande ni
              donnée client.
            </p>
          </div>
          <div className="admin-stats">
            <div>
              <span>Produits visibles</span>
              <strong>{visible.length}</strong>
            </div>
            <div>
              <span>Catégories visibles</span>
              <strong>{new Set(visible.map((p) => p.category)).size}</strong>
            </div>
            <div>
              <span>Produits masqués</span>
              <strong>{all.length - visible.length}</strong>
            </div>
          </div>
          {notice && (
            <p className="admin-feedback success" role="status">
              {notice}
            </p>
          )}
          {error && (
            <p className="admin-feedback error" role="alert">
              {error}
            </p>
          )}
          <div className="admin-workspace">
            <div className="admin-catalogue-card" id="admin-catalogue">
              <div className="admin-card-heading">
                <h2>Catalogue</h2>
                <span>
                  {rows.length} produit{rows.length > 1 ? "s" : ""}
                </span>
              </div>
              <div className="admin-filters">
                <label>
                  <span className="visually-hidden">Rechercher un produit</span>
                  <input
                    value={search}
                    onChange={(event) => {
                      setSearch(event.target.value);
                      setPage(0);
                    }}
                    placeholder="Rechercher une création…"
                  />
                </label>
                <label>
                  <span className="visually-hidden">
                    Filtrer par visibilité
                  </span>
                  <select
                    value={filter}
                    onChange={(event) => {
                      setFilter(event.target.value);
                      setPage(0);
                    }}
                  >
                    <option value="all">Tous les produits</option>
                    <option value="visible">Visibles</option>
                    <option value="hidden">Masqués</option>
                  </select>
                </label>
              </div>
              <div className="admin-table-wrap">
                <table className="admin-products-table">
                  <caption className="visually-hidden">
                    Produits du catalogue de démonstration
                  </caption>
                  <thead>
                    <tr>
                      <th scope="col">Produit</th>
                      <th scope="col">Prix</th>
                      <th scope="col">Statut</th>
                      <th scope="col">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pageRows.map((product) => (
                      <tr key={product.id}>
                        <td>
                          <div className="admin-product-name">
                            <img src={product.image01} alt="" loading="lazy" />
                            <div>
                              <strong>{product.title}</strong>
                              <small>
                                {product.category}
                                {product.localEdit ? " · Démo locale" : ""}
                              </small>
                            </div>
                          </div>
                        </td>
                        <td data-label="Prix">{formatPrice(product.price)}</td>
                        <td data-label="Statut">
                          <span
                            className={
                              "admin-status" + (product.hidden ? " hidden" : "")
                            }
                          >
                            {product.hidden ? "Masqué" : "Visible"}
                          </span>
                        </td>
                        <td>
                          <div className="admin-row-actions">
                            <button
                              type="button"
                              aria-label={"Modifier " + product.title}
                              onClick={() => edit(product)}
                            >
                              <i className="ri-edit-line" aria-hidden="true" />{" "}
                              Modifier
                            </button>
                            <button
                              type="button"
                              aria-label={
                                (product.hidden ? "Restaurer " : "Masquer ") +
                                product.title
                              }
                              onClick={() =>
                                run(
                                  () =>
                                    setDemoProductHidden(
                                      product.id,
                                      !product.hidden,
                                    ),
                                  product.hidden
                                    ? "Produit restauré dans le menu."
                                    : "Produit masqué. Vous pouvez le restaurer ici.",
                                )
                              }
                            >
                              {product.hidden ? "Restaurer" : "Masquer"}
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {!rows.length && (
                  <p className="admin-empty">
                    Aucun produit ne correspond à votre recherche.
                  </p>
                )}
              </div>
              <nav
                className="admin-pagination"
                aria-label="Pagination du catalogue"
              >
                <span>
                  {rows.length ? currentPage * pageSize + 1 : 0}–
                  {Math.min((currentPage + 1) * pageSize, rows.length)} sur{" "}
                  {rows.length}
                </span>
                <div>
                  <button
                    type="button"
                    disabled={currentPage === 0}
                    onClick={() => setPage(currentPage - 1)}
                  >
                    Précédent
                  </button>
                  <button
                    type="button"
                    disabled={currentPage >= pageCount - 1}
                    onClick={() => setPage(currentPage + 1)}
                  >
                    Suivant
                  </button>
                </div>
              </nav>
            </div>
            <form className="admin-editor-card" onSubmit={save}>
              <div className="admin-card-heading">
                <h2 ref={editor} tabIndex="-1">
                  {draft.id ? "Modifier la création" : "Nouvelle création"}
                </h2>
                <span>{draft.id ? "Édition" : "Ajout"}</span>
              </div>
              <div className="admin-image-preview">
                {draft.image01 ? (
                  <img
                    src={draft.image01}
                    alt="Aperçu de la photo du produit"
                  />
                ) : (
                  <div>
                    <i className="ri-image-add-line" aria-hidden="true" />
                    <span>Votre prochaine création</span>
                  </div>
                )}
              </div>
              <label
                className="admin-upload-label"
                htmlFor="admin-product-photo"
              >
                Importer une photo
                <input
                  ref={photoInput}
                  id="admin-product-photo"
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={photo}
                  disabled={imageBusy}
                />
              </label>
              <small className="admin-field-help">
                {imageBusy
                  ? "Lecture de la photo…"
                  : "JPG, PNG ou WebP · 1 Mo maximum. PNG transparent conseillé. L’import ne retire pas le fond."}
              </small>
              <label htmlFor="admin-product-title">
                Nom du produit
                <input
                  id="admin-product-title"
                  name="title"
                  value={draft.title}
                  onChange={change}
                  maxLength={120}
                  required
                />
              </label>
              <div className="admin-form-row">
                <label htmlFor="admin-product-price">
                  Prix démo (DA)
                  <input
                    id="admin-product-price"
                    name="price"
                    type="number"
                    min="0.01"
                    max="1000000"
                    step="0.01"
                    value={draft.price}
                    onChange={change}
                    required
                  />
                </label>
                <label htmlFor="admin-product-category">
                  Catégorie
                  <select
                    id="admin-product-category"
                    name="category"
                    value={draft.category}
                    onChange={(event) =>
                      setDraft((value) => ({
                        ...value,
                        category: event.target.value,
                        collection: "",
                      }))
                    }
                  >
                    {categoryOptions.map((category) => (
                      <option key={category}>{category}</option>
                    ))}
                    <option value="__new">+ Nouvelle catégorie</option>
                  </select>
                </label>
              </div>
              {draft.category === "__new" && (
                <label htmlFor="admin-new-category">
                  Nouvelle catégorie
                  <input
                    id="admin-new-category"
                    name="newCategory"
                    value={draft.newCategory}
                    onChange={change}
                    maxLength={40}
                    required
                  />
                </label>
              )}
              <label htmlFor="admin-product-collection">
                Collection / famille <small>(facultatif)</small>
                <input
                  id="admin-product-collection"
                  name="collection"
                  value={draft.collection}
                  onChange={change}
                  list="admin-collections"
                  maxLength={80}
                  placeholder="Ex. Tartes à la pistache"
                />
                <datalist id="admin-collections">
                  {collections.map((label) => (
                    <option key={label} value={label} />
                  ))}
                </datalist>
              </label>
              <label htmlFor="admin-product-description">
                Description
                <textarea
                  id="admin-product-description"
                  name="desc"
                  value={draft.desc}
                  onChange={change}
                  maxLength={800}
                  rows={3}
                />
              </label>
              <p className="admin-field-help">
                Les prix modifiés sont marqués « Tarif démo local », sans
                validation de la boutique.
              </p>
              <button
                className="admin-primary admin-save"
                type="submit"
                disabled={imageBusy}
              >
                {draft.id ? "Enregistrer les modifications" : "Ajouter au menu"}
              </button>
              {draft.id && (
                <button
                  className="admin-secondary admin-save"
                  type="button"
                  onClick={() => setDraft(emptyDraft())}
                >
                  Annuler l’édition
                </button>
              )}
            </form>
          </div>
          <div className="admin-backup-card">
            <div>
              <h2>Garder vos essais.</h2>
              <p>
                Exportez un fichier JSON pour déplacer les produits et photos
                vers une autre adresse. L’import fusionne les produits par
                identifiant.
              </p>
            </div>
            <div className="admin-backup-actions">
              <button
                type="button"
                className="admin-secondary"
                onClick={() =>
                  run(
                    downloadBackup,
                    "Sauvegarde préparée pour le téléchargement.",
                  )
                }
              >
                Exporter la sauvegarde
              </button>
              <button
                type="button"
                className="admin-secondary"
                onClick={() => importInput.current?.click()}
              >
                Importer une sauvegarde
              </button>
              <input
                ref={importInput}
                className="visually-hidden"
                aria-label="Importer une sauvegarde JSON"
                type="file"
                accept=".json,application/json"
                onChange={importBackup}
              />
              <button
                type="button"
                className="admin-reset"
                onClick={() => setConfirmReset(true)}
              >
                Réinitialiser la démo
              </button>
            </div>
            {confirmReset && (
              <div
                className="admin-reset-confirm"
                role="group"
                aria-label="Confirmer la réinitialisation"
              >
                <p>
                  Restaurer le catalogue initial ? Exportez vos essais avant de
                  continuer : les ajouts et photos locaux seront supprimés.
                </p>
                <button
                  type="button"
                  className="admin-secondary"
                  onClick={() => {
                    if (run(resetDemoCatalog, "Catalogue initial restauré.")) {
                      setConfirmReset(false);
                      setDraft(emptyDraft());
                    }
                  }}
                >
                  Restaurer le catalogue initial
                </button>
                <button
                  type="button"
                  className="admin-secondary"
                  onClick={() => setConfirmReset(false)}
                >
                  Annuler
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
