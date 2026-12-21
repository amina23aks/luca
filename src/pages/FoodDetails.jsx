import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Container, Row, Col } from "reactstrap";
import { useDispatch, useSelector } from "react-redux";
import {
  findProduct,
  variantsFor,
  relatedFor,
  formatPrice,
  priceLabel,
} from "../lib/catalog";
import { useCatalog } from "../lib/useCatalog";
import { cartActions } from "../store/shopping-cart/cartSlice";
import { favoritesActions } from "../store/favoritesSlice";
import ProductCard from "../components/UI/product-card/ProductCard";
import Comments from "../components/UI/Comments";
import "../styles/product-details.css";

export default function FoodDetails() {
  useCatalog();
  const { id } = useParams();
  const product = findProduct(id);
  const dispatch = useDispatch();
  const favorite = useSelector((s) =>
    s.favorites.items.some((p) => p.id === product?.id),
  );
  const [tab, setTab] = useState("desc");
  const [notice, setNotice] = useState("");
  useEffect(() => {
    window.scrollTo(0, 0);
    setNotice("");
    setTab("desc");
  }, [id]);
  if (!product)
    return (
      <section>
        <Container>
          <h1>Product not found</h1>
          <Link to="/Menu">Back to Menu</Link>
        </Container>
      </section>
    );
  const variants = variantsFor(product);
  return (
    <section className="product-details-page">
      <Container>
        <Row>
          <Col lg="6" md="6">
            <div className="product__main-img">
              <img
                src={product.image01}
                alt={product.title}
                className="w-100"
              />
            </div>
          </Col>
          <Col lg="6" md="6">
            <div className="single__product-content">
              <Link
                className="product-category-link"
                to={`/Menu?category=${encodeURIComponent(product.category)}`}
              >
                {product.category}
              </Link>
              <h1 className="product__title mb-3">{product.title}</h1>
              <p className="product__price">
                Price: <span>{formatPrice(product.price)}</span>
              </p>
              <p className="product-price-status">{priceLabel(product)}</p>
              {product.estimate && (
                <p className="product-price-context">
                  Estimation pour cette démonstration, comparée à des produits
                  similaires. Le tarif réel reste à confirmer en boutique.
                </p>
              )}
              {product.category === "Gros-modèles" &&
                product.priceStatus !== "published" && (
                  <p className="product-price-context">
                    Prix de démonstration conservé. Le prix réel dépend du
                    format et du nombre de parts ; devis boutique nécessaire.
                  </p>
                )}
              <p className="product-family-label">{product.familyLabel}</p>
              {variants.length > 1 && (
                <fieldset className="product-flavors">
                  <legend>Choose from this collection</legend>
                  <div className="product-flavor-options">
                    {variants.map((p) => (
                      <Link
                        to={`/foods/${p.id}`}
                        key={p.id}
                        className="product-flavor"
                        aria-label={`${p.title}, ${formatPrice(p.price)}`}
                        aria-current={p.id === product.id ? "page" : undefined}
                      >
                        <img src={p.image01} alt="" />
                        <span>{p.title}</span>
                      </Link>
                    ))}
                  </div>
                </fieldset>
              )}
              <div className="d-flex align-items-center gap-3 product-action-buttons">
                <button
                  className="favorite-btnD"
                  aria-pressed={favorite}
                  onClick={() =>
                    dispatch(favoritesActions.toggleFavorite(product))
                  }
                >
                  <i
                    className={favorite ? "ri-heart-fill" : "ri-heart-add-line"}
                    aria-hidden="true"
                  />{" "}
                  {favorite ? "Remove from Favorites" : "Add to Favorites"}
                </button>
                <button
                  className="addTOCart__btnD"
                  onClick={() => {
                    dispatch(cartActions.addItem(product));
                    setNotice(`${product.title} added to cart.`);
                  }}
                >
                  <i className="ri-shopping-cart-line" aria-hidden="true" /> Add
                  to Cart
                </button>
              </div>
              <p role="status" className="product-action-notice">
                {notice}
              </p>
            </div>
          </Col>
          <Col lg="12">
            <div
              className="tabs d-flex align-items-center gap-5 py-3"
              role="tablist"
              aria-label="Product information"
            >
              <button
                className={`product-tab ${tab === "desc" ? "tab__active" : ""}`}
                role="tab"
                id="description-tab"
                aria-selected={tab === "desc"}
                aria-controls="product-info-panel"
                onClick={() => setTab("desc")}
              >
                Description
              </button>
              <button
                className={`product-tab ${tab === "comments" ? "tab__active" : ""}`}
                role="tab"
                id="comments-tab"
                aria-selected={tab === "comments"}
                aria-controls="product-info-panel"
                onClick={() => setTab("comments")}
              >
                Comments
              </button>
            </div>
            <div
              id="product-info-panel"
              role="tabpanel"
              aria-labelledby={
                tab === "desc" ? "description-tab" : "comments-tab"
              }
            >
              {tab === "desc" ? (
                <div className="tab__content">
                  <p>{product.desc}</p>
                </div>
              ) : (
                <Comments key={product.id} productId={product.id} />
              )}
            </div>
          </Col>
          <Col lg="12" className="mb-5 mt-4">
            <h2 className="related__Product-title">You might also like</h2>
          </Col>
          {relatedFor(product).map((item) => (
            <Col lg="3" md="4" sm="6" xs="6" className="mb-4" key={item.id}>
              <ProductCard item={item} />
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}
