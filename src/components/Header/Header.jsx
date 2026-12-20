import React, { useRef, useEffect } from "react";

import { Container } from "reactstrap";
import logo from "../../assets/images/res-logo.png";
import { NavLink, Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";

import { cartUiActions } from "../../store/shopping-cart/cartUiSlice";

import "../../styles/header.css";
import UserMenu from "../UI/UserMenu/UserMenu.jsx";
const nav__links = [
  {
    display: "Home",
    path: "/home",
  },
  {
    display: "About",
    path: "/About",
  },
  {
    display: "Menu",
    path: "/Menu",
  },

  {
    display: "Contact",
    path: "/contact",
  },
];

const Header = () => {
  const menuRef = useRef(null);
  const headerRef = useRef(null);
  const totalQuantity = useSelector((state) => state.cart.totalQuantity);
  const dispatch = useDispatch();

  const toggleMenu = () => menuRef.current.classList.toggle("show__menu");

  const toggleCart = () => {
    dispatch(cartUiActions.toggle());
  };

  useEffect(() => {
    const onScroll = () => {
      if (!headerRef.current) return;
      headerRef.current.classList.toggle("header__shrink", window.scrollY > 80);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="header" ref={headerRef}>
      <Container>
        <div className="nav__wrapper d-flex align-items-center justify-content-between">
          <div className="logo">
            <img src={logo} alt="logo" />
          </div>

          {/* ======= menu ======= */}
          <div className="navigation" ref={menuRef} onClick={toggleMenu}>
            <div className="menu d-flex align-items-center gap-5">
              {nav__links.map((item, index) => (
                <NavLink
                  to={item.path}
                  key={index}
                  className={(navClass) =>
                    navClass.isActive ? "active__menu" : ""
                  }
                >
                  {item.display}
                </NavLink>
              ))}
            </div>
          </div>

          {/* ======== nav right icons ========= */}
          <div className="nav__right d-flex align-items-center gap-4">
            <span className="favorite__icon">
              <Link to="/Favorite" aria-label="Favorites">
                <i className="ri-heart-line"></i> {/* Favorite Icon */}
              </Link>
            </span>
            <button
              type="button"
              className="cart__icon nav-icon-button"
              aria-label={`Open cart, ${totalQuantity} items`}
              onClick={toggleCart}
            >
              <i className="ri-shopping-bag-line"></i>
              <span className="cart__badge">{totalQuantity}</span>
            </button>

            <UserMenu />

            <button
              type="button"
              className="mobile__menu nav-icon-button"
              aria-label="Toggle navigation"
              onClick={toggleMenu}
            >
              <i className="ri-menu-line"></i>
            </button>
          </div>
        </div>
      </Container>
    </header>
  );
};

export default Header;
