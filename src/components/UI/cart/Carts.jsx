import React, { useEffect, useRef } from "react";
import { ListGroup } from "reactstrap";
import { Link, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { cartUiActions } from "../../../store/shopping-cart/cartUiSlice";
import CartItem from "./CartItem";
import "../../../styles/shopping-cart.css";

export default function Carts() {
  const dispatch = useDispatch();
  const ref = useRef(null);
  const { cartItems, totalAmount } = useSelector((s) => s.cart);
  const location = useLocation();
  const firstPath = useRef(location.pathname);
  const close = () => dispatch(cartUiActions.toggle());
  useEffect(() => {
    const previous = document.activeElement;
    const dialog = ref.current;
    const overflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = overflow;
      previous?.focus();
    };
  }, []);
  useEffect(() => {
    if (location.pathname !== firstPath.current)
      dispatch(cartUiActions.toggle());
  }, [location.pathname, dispatch]);
  return (
    <dialog
      ref={ref}
      className="cart-dialog"
      aria-labelledby="cart-title"
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className="cart">
        <div className="cart__close">
          <h2 id="cart-title">Your Cart</h2>
          <button type="button" aria-label="Close cart" onClick={close}>
            <i className="ri-close-fill" aria-hidden="true" />
          </button>
        </div>
        <div className="cart__item-list">
          {cartItems.length === 0 ? (
            <h6 className="text-center mt-5">No item added to the cart</h6>
          ) : (
            <ListGroup>
              {cartItems.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
            </ListGroup>
          )}
        </div>
        <div className="cart__bottom d-flex align-items-center justify-content-between">
          <h6>
            Subtotal: <span>{totalAmount}DA</span>
          </h6>
          {cartItems.length > 0 && (
            <Link to="/checkout" onClick={close}>
              Checkout
            </Link>
          )}
        </div>
      </div>
    </dialog>
  );
}
