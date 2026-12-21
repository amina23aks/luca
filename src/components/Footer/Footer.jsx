import React from "react";
import { Link } from "react-router-dom";
import { SiTiktok } from "react-icons/si";
import logo from "../../assets/images/res-logo.png";
import "../../styles/footer.css";
export default function Footer() {
  return (
    <footer className="footer luca-footer">
      <div className="container">
        <div className="luca-footer-grid">
          <div className="luca-footer-brand">
            <img src={logo} alt="" width="48" height="48" />
            <h2>Lucas Castello</h2>
            <p>
              Un univers de pâtisseries, de textures et de moments gourmands.
            </p>
          </div>
          <div>
            <h2>Boutique & livraison</h2>
            <p>Dely Ibrahim · Alger</p>
            <p>
              Horaires, disponibilité, zones et frais de livraison à confirmer
              directement avec la boutique.
            </p>
            <a className="footer-contact-link" href="tel:+213549651172">
              05 49 65 11 72
            </a>
          </div>
          <nav aria-label="Footer pages">
            <h2>Pages</h2>
            <ul>
              <li>
                <Link to="/home">Home</Link>
              </li>
              <li>
                <Link to="/About">About</Link>
              </li>
              <li>
                <Link to="/Menu">Menu</Link>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
              <li>
                <Link to="/admin-demo">Administration démo ↗</Link>
              </li>
            </ul>
          </nav>
          <div>
            <h2>Suivre la maison</h2>
            <p>
              Retrouvez les actualités et les créations sur les pages de la
              marque.
            </p>
            <div className="footer-social-links">
              <a
                href="https://www.instagram.com/lapatisserieparlucascastello/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Lucas Castello"
              >
                <i className="ri-instagram-line" aria-hidden="true" />
              </a>
              <a
                href="https://www.facebook.com/lartisanpatissier.lucascastello/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook Lucas Castello"
              >
                <i className="ri-facebook-line" aria-hidden="true" />
              </a>
              <a
                href="https://www.tiktok.com/@lucascastellodz"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok Lucas Castello"
              >
                <SiTiktok aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
        <div className="luca-footer-bottom">
          <p>© {new Date().getFullYear()} · Réalisé par Amina.</p>
        </div>
      </div>
    </footer>
  );
}
