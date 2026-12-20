import React, { useEffect, useRef, useState } from "react";
import { Container } from "reactstrap";
import { NavLink, Link, useLocation } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import logo from "../../assets/images/res-logo.png";
import { cartUiActions } from "../../store/shopping-cart/cartUiSlice";
import UserMenu from "../UI/UserMenu/UserMenu.jsx";
import "../../styles/header.css";
const links = [
  ["Home", "/home"],
  ["About", "/About"],
  ["Menu", "/Menu"],
  ["Contact", "/contact"],
];
export default function Header() {
  const [open, setOpen] = useState(false),
    [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef(null),
    location = useLocation(),
    dispatch = useDispatch();
  const totalQuantity = useSelector((s) => s.cart.totalQuantity);
  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.search]);
  useEffect(() => {
    const scroll = () => setScrolled(window.scrollY > 24);
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    return () => window.removeEventListener("scroll", scroll);
  }, []);
  useEffect(() => {
    if (!open) return;
    const key = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, [open]);
  return (
    <header
      className={"header luca-header" + (scrolled ? " header__shrink" : "")}
    >
      <Container>
        <div className="nav__wrapper">
          <Link
            className="luca-brand"
            to="/home"
            aria-label="Luca Castello home"
          >
            <img src={logo} alt="" width="54" height="54" />
            <span>
              Luca Castello<small>PÂTISSERIE ARTISANALE</small>
            </span>
          </Link>
          <nav
            id="main-navigation"
            aria-label="Main navigation"
            className={"navigation" + (open ? " navigation-open" : "")}
          >
            <div className="menu">
              {links.map(([name, path]) => (
                <NavLink
                  key={path}
                  to={path}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) => (isActive ? "active__menu" : "")}
                >
                  {name}
                </NavLink>
              ))}
            </div>
          </nav>
          <div className="nav__right">
            <Link
              className="nav-action favorite__icon"
              to="/Favorite"
              aria-label="Favorites"
              title="Favorites"
            >
              <i className="ri-heart-line" aria-hidden="true" />
            </Link>
            <button
              className="nav-action cart__icon"
              type="button"
              aria-label={`Open cart, ${totalQuantity} items`}
              onClick={() => dispatch(cartUiActions.toggle())}
            >
              <i className="ri-shopping-bag-line" aria-hidden="true" />
              {totalQuantity > 0 && (
                <span className="cart__badge" aria-hidden="true">
                  {totalQuantity}
                </span>
              )}
            </button>
            <UserMenu />
            <button
              className="nav-action mobile__menu"
              ref={toggleRef}
              type="button"
              aria-label="Toggle navigation"
              aria-expanded={open}
              aria-controls="main-navigation"
              onClick={() => setOpen(!open)}
            >
              <i
                className={open ? "ri-close-line" : "ri-menu-3-line"}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </Container>
    </header>
  );
}
