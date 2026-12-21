import React from "react";
import "../../../styles/product-card.css";
import { Link } from "react-router-dom";
import { formatPrice, priceLabel } from "../../../lib/catalog";
import { useDispatch, useSelector } from "react-redux";
import { cartActions } from "../../../store/shopping-cart/cartSlice";
import { favoritesActions } from "../../../store/favoritesSlice";

const ProductCard = (props) => {
  const { id, title, image01, price } = props.item;
  const dispatch = useDispatch();
  const favorite = useSelector((s) =>
    s.favorites.items.some((item) => item.id === id),
  );

  const toggleFavorite = () => {
    dispatch(favoritesActions.toggleFavorite(props.item));
  };

  const addToCart = () => {
    dispatch(
      cartActions.addItem({
        id,
        title,
        image01,
        price,
      }),
    );
  };

  return (
    <div className="product__item">
      <div className="product__img">
        <Link to={`/foods/${id}`}>
          <img src={image01} alt={title} loading="lazy" />
        </Link>
      </div>

      <div className="product__content">
        <h5 className="product__title">
          <Link to={`/foods/${id}`}>{title}</Link>
        </h5>
        <small className="product-price-status">{priceLabel(props.item)}</small>
        <div className="product__details">
          <span className="product__price">{formatPrice(price)}</span>
          <button
            className="favorite-btn"
            aria-label={`${favorite ? "Remove from favorites" : "Add to favorites"}: ${title}`}
            aria-pressed={favorite}
            onClick={toggleFavorite}
          >
            <i className={favorite ? "ri-heart-fill" : "ri-heart-add-line"}></i>
          </button>
          <button
            className="addTOCart__btn"
            aria-label={`Add to cart: ${title}`}
            onClick={addToCart}
          >
            <i className="ri-shopping-cart-line"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
