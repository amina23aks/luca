import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { Container } from "reactstrap";
import Helmet from "../components/Helmet/Helmet";
import { cartActions } from "../store/shopping-cart/cartSlice";
import { formatPrice, findProduct, priceLabel } from "../lib/catalog";
import { wilayas, deliveryQuote, orderTotals } from "../lib/delivery";
import "../styles/checkout.css";
export default function Checkout() {
  const items = useSelector((s) => s.cart.cartItems),
    dispatch = useDispatch();
  const [mode, setMode] = useState("delivery"),
    [wilaya, setWilaya] = useState(""),
    [notice, setNotice] = useState("");
  const { subtotal, shipping, total } = orderTotals(
    items,
    deliveryQuote(mode, wilaya),
  );
  const prototype = items.some(
    (p) => findProduct(p.id)?.priceStatus !== "published",
  );
  if (!items.length)
    return (
      <Helmet title="Checkout">
        <section className="checkout-empty">
          <Container>
            <i className="ri-shopping-bag-line" aria-hidden="true" />
            <h1>Your bag is empty</h1>
            <p>Choose a little sweetness before reviewing your order.</p>
            <Link className="checkout-primary" to="/Menu">
              Explore the Menu
            </Link>
          </Container>
        </section>
      </Helmet>
    );
  return (
    <Helmet title="Checkout">
      <section className="checkout-page">
        <Container>
          <Link className="checkout-back" to="/Menu">
            ← Continue shopping
          </Link>
          <div className="checkout-heading">
            <span>YOUR SELECTION</span>
            <h1>A little sweetness, almost yours.</h1>
            <p>
              Check your pastries and tell us where you would like to receive
              them.
            </p>
          </div>
          <div className="checkout-layout">
            <form
              className="checkout-card checkout-address"
              onSubmit={(e) => {
                e.preventDefault();
                setNotice(
                  "Demo order reviewed. No order, payment or personal details have been sent.",
                );
              }}
            >
              <h2>
                <span>01</span> Your details
              </h2>
              <div className="checkout-fields">
                <label>
                  Full name
                  <input
                    name="fullName"
                    autoComplete="name"
                    required
                    maxLength={100}
                  />
                </label>
                <label>
                  Phone number
                  <input
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    placeholder="05 00 00 00 00"
                    required
                    maxLength={25}
                  />
                </label>
                <label className="checkout-full">
                  Email
                  <input
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    maxLength={254}
                  />
                </label>
              </div>
              <h2>
                <span>02</span> Receive your order
              </h2>
              <fieldset className="checkout-methods">
                <legend className="visually-hidden">Delivery method</legend>
                <label className={mode === "delivery" ? "selected" : ""}>
                  <input
                    type="radio"
                    name="method"
                    value="delivery"
                    checked={mode === "delivery"}
                    onChange={() => setMode("delivery")}
                  />
                  <span>
                    <strong>Delivery</strong>
                    <small>Temporary demo fee by wilaya</small>
                  </span>
                  <i className="ri-truck-line" aria-hidden="true" />
                </label>
                <label className={mode === "pickup" ? "selected" : ""}>
                  <input
                    type="radio"
                    name="method"
                    value="pickup"
                    checked={mode === "pickup"}
                    onChange={() => setMode("pickup")}
                  />
                  <span>
                    <strong>Pickup</strong>
                    <small>Collect at the boutique</small>
                  </span>
                  <i className="ri-store-2-line" aria-hidden="true" />
                </label>
              </fieldset>
              {mode === "delivery" ? (
                <div className="checkout-fields">
                  <label className="checkout-full">
                    Wilaya
                    <select
                      name="wilaya"
                      autoComplete="address-level1"
                      required
                      value={wilaya}
                      onChange={(e) => setWilaya(e.target.value)}
                    >
                      <option value="">Select a wilaya</option>
                      {wilayas.map((w) => (
                        <option key={w.code} value={w.code}>
                          {w.code} — {w.name}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="checkout-full">
                    Commune
                    <input
                      name="commune"
                      autoComplete="address-level2"
                      required
                      maxLength={100}
                    />
                  </label>
                  <label className="checkout-full">
                    Street address
                    <input
                      name="address"
                      autoComplete="street-address"
                      required
                      maxLength={250}
                      placeholder="Street, building and apartment"
                    />
                  </label>
                  <p className="checkout-full checkout-delivery-note">
                    Temporary demo rates: Alger 400 DA; Blida, Boumerdès and
                    Tipaza 600 DA; other wilayas 800 DA. These are not confirmed
                    shop prices. Availability and the final fee need
                    confirmation.
                  </p>
                </div>
              ) : (
                <p className="checkout-delivery-note">
                  Pickup time and boutique availability are confirmed with the
                  shop.
                </p>
              )}
              <label className="checkout-note-label">
                Order note <span>(optional)</span>
                <textarea
                  name="note"
                  rows="3"
                  maxLength={500}
                  placeholder="Anything we should know?"
                />
              </label>
              <p className="checkout-demo">
                This is a demonstration. Online orders and payment are not
                connected.
              </p>
              <button className="checkout-primary" type="submit">
                Review demo order{" "}
                <i className="ri-arrow-right-line" aria-hidden="true" />
              </button>
              {notice && (
                <p className="checkout-notice" role="status">
                  {notice}
                </p>
              )}
            </form>
            <aside
              className="checkout-card checkout-summary"
              aria-labelledby="order-summary-title"
            >
              <div className="checkout-summary-heading">
                <h2 id="order-summary-title">Your selection</h2>
                <span>
                  {items.reduce((n, p) => n + p.quantity, 0)}{" "}
                  {items.reduce((n, p) => n + p.quantity, 0) === 1
                    ? "item"
                    : "items"}
                </span>
              </div>
              <ul className="checkout-items">
                {items.map((p) => (
                  <li key={p.id}>
                    <Link
                      to={`/foods/${p.id}`}
                      className="checkout-product-image"
                    >
                      <img src={p.image01} alt={p.title} />
                    </Link>
                    <div className="checkout-product-info">
                      <Link to={`/foods/${p.id}`}>{p.title}</Link>
                      <small>{formatPrice(p.price)} / item</small>
                      {findProduct(p.id)?.priceStatus !== "published" && (
                        <small className="prototype-price-label">
                          {priceLabel(findProduct(p.id))}
                        </small>
                      )}
                      <div className="checkout-quantity">
                        <button
                          type="button"
                          aria-label={`Decrease ${p.title}`}
                          onClick={() => dispatch(cartActions.removeItem(p.id))}
                        >
                          −
                        </button>
                        <span aria-label={`Quantity: ${p.quantity}`}>
                          {p.quantity}
                        </span>
                        <button
                          type="button"
                          disabled={p.quantity >= 99}
                          aria-label={`Increase ${p.title}`}
                          onClick={() =>
                            dispatch(cartActions.addItem({ id: p.id }))
                          }
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <strong className="checkout-line-price">
                      {formatPrice(p.price * p.quantity)}
                    </strong>
                  </li>
                ))}
              </ul>
              <dl className="checkout-totals">
                <div>
                  <dt>Subtotal</dt>
                  <dd>{formatPrice(subtotal)}</dd>
                </div>
                <div>
                  <dt>
                    {mode === "pickup" ? "Pickup" : "Delivery (demo estimate)"}
                  </dt>
                  <dd>
                    {shipping === null ? "À confirmer" : formatPrice(shipping)}
                  </dd>
                </div>
              </dl>
              <div className="checkout-grand-total" aria-live="polite">
                <span>
                  {total === null
                    ? "Total before delivery"
                    : prototype || mode === "delivery"
                      ? "Estimated total"
                      : "Total"}
                </span>
                <strong>{formatPrice(total ?? subtotal)}</strong>
              </div>
              {shipping === null && (
                <p className="checkout-total-note">
                  The delivery fee is not included yet.
                </p>
              )}
              {mode === "delivery" && shipping !== null && (
                <p className="checkout-total-note">
                  Includes a temporary delivery estimate, not a confirmed shop
                  quote.
                </p>
              )}
              {prototype && (
                <p className="checkout-total-note">
                  Your selection includes estimated or unconfirmed prototype
                  prices. The final amount needs confirmation.
                </p>
              )}
              <Link className="checkout-edit" to="/Menu">
                Add something else →
              </Link>
            </aside>
          </div>
        </Container>
      </section>
    </Helmet>
  );
}
