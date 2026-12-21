import React from "react";

import SourcePhoto from "../components/UI/SourcePhoto";
import Helmet from "../components/Helmet/Helmet.jsx";
import { Container, Row, Col, ListGroup, ListGroupItem } from "reactstrap";

import "../styles/home-refresh.css";
import "../styles/hero-section.css";

import { Link } from "react-router-dom";

import Category from "../components/UI/category/Category.jsx";
import AboutSection from "../components/UI/AboutSection/AboutSection.jsx";
import "../styles/home.css";

import featureImg01 from "../assets/images/delivery.gif";
import featureImg02 from "../assets/images/cake.gif";
import featureImg03 from "../assets/images/box.gif";

import { findProduct } from "../lib/catalog";
import { useCatalog } from "../lib/useCatalog";
import ProductCard from "../components/UI/product-card/ProductCard.jsx";
import whyImg from "../assets/images/why.jpg";

import TestimonialSlider from "../components/UI/slider/TestimonialSlider.jsx";

const featureData = [
  {
    title: "Livraison Rapide",
    imgUrl: featureImg01,
    desc: "Des pâtisseries fraîches et délicieuses livrées rapidement à votre porte, pour satisfaire vos envies sucrées.",
  },

  {
    title: "Dégustation sur Place",
    imgUrl: featureImg02,
    desc: "Venez savourer nos créations directement dans notre pâtisserie, où chaque bouchée est un pur moment de plaisir.",
  },

  {
    title: "Retrait Facile",
    imgUrl: featureImg03,
    desc: "Commandez en ligne et récupérez vos pâtisseries en toute simplicité, prêtes à être dégustées.",
  },
];

const Home = () => {
  const catalog = useCatalog();
  const preferred = ["47", "41", "46", "39", "09", "27", "43", "44"]
    .map(findProduct)
    .filter(Boolean);
  const homeMenu = [
    ...preferred,
    ...catalog.filter((p) => !preferred.some((item) => item.id === p.id)),
  ].slice(0, 8);
  return (
    <Helmet title="Home">
      <section className="home-hero">
        <Container>
          <Row className="align-items-center gy-4">
            <Col lg="6" md="6">
              <div className="hero__content  ">
                <h5 className="mb-3">Bienvenue chez Lucas Castello</h5>
                <h1 className="mb-4 hero__title">
                  Découvrez nos <span>délices artisanaux</span> et pâtisseries{" "}
                  <br />
                  créés avec amour et livrés <span>frais et à temps</span>
                </h1>

                <p>
                  Des Gros modèles aux Entremets, Viennoiseries et Tartes, Luca
                  Castello vous offre une expérience pâtissière raffinée et
                  unique. Commandez dès maintenant et laissez-nous ajouter une
                  touche sucrée à vos moments spéciaux !
                </p>

                <div className="hero__btns mt-4">
                  <Link className="home-primary-button" to="/Menu">
                    Explorez notre menu <span aria-hidden="true">↗</span>
                  </Link>
                </div>
                <p className="home-delivery-note">
                  <i className="ri-truck-line" aria-hidden="true" />
                  <span>
                    Livraison disponible{" "}
                    <small>
                      Zones, tarifs et délais à confirmer en boutique.
                    </small>
                  </span>
                </p>
              </div>
            </Col>

            <Col lg="6" md="6">
              <figure className="hero__img home-hero-visual">
                <SourcePhoto
                  src="https://res.cloudinary.com/dxiwd3umo/image/upload/t_Restos-dz%2Cf_auto%2Cq_auto%2Cw_800%2Ch_600%2Cc_fill/v1728781012/3_g7rlez.jpg"
                  fallback="/images/product_2.5.jpg"
                  alt="Pâtisseries Lucas Castello, photo de présentation dans le magasin"
                  width="800"
                  height="600"
                  fetchPriority="high"
                />
                <figcaption>
                  Lucas Castello · Photo publiée sur Restos.dz ·{" "}
                  <a
                    href="https://www.restosdz.com/restaurant/lucas-castello_2"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Source
                  </a>
                </figcaption>
              </figure>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="pb-0 pr-0">
        <Category />
      </section>

      <section className="pt pr">
        <AboutSection isHomePage={true} />{" "}
        {/* Pass the prop to render the button */}
      </section>

      <section>
        <Container>
          <Row>
            <Col lg="12" className="text-center">
              <h5 className="feature__subtitle mb-4">Nos créations</h5>
              <h2 className="feature__title">Détendez-vous chez vous</h2>
              <h2 className="feature__title">
                Nous nous <span>occuperons de tout</span>
              </h2>
              <p className="mb-1 mt-4 feature__text">
                Des Gros modèles aux Entremets, Tartes et Viennoiseries, nous
                créons des pâtisseries délicieuses et raffinées pour chaque
                occasion.
              </p>
              <p className="feature__text">
                Laissez-nous apporter une touche sucrée à votre journée avec nos
                produits artisanaux, préparés avec soin et livrés à votre porte.
              </p>
            </Col>

            {featureData.map((item, index) => (
              <Col lg="4" md="6" sm="6" key={index} className="mt-5">
                <div className="feature__item text-center px-5 py-3">
                  <img
                    src={item.imgUrl}
                    alt="feature-img"
                    className="w-25 mb-3"
                  />
                  <h5 className=" fw-bold mb-3">{item.title}</h5>
                  <p>{item.desc}</p>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      <section className="why__choose-us">
        <Container>
          <Row>
            <Col lg="6" md="6">
              <img src={whyImg} alt="why-tasty-treat" className="w-100" />
            </Col>

            <Col lg="6" md="6">
              <div className="why__tasty-treat">
                <h2 className="tasty__treat-title mb-4">
                  Pourquoi choisir <span>nos délices</span> ?
                </h2>
                <p className="tasty__treat-desc">
                  Des pâtisseries artisanales, créées avec passion et soin, pour
                  offrir une expérience gourmande inoubliable. Chaque bouchée
                  est un voyage dans l'univers sucré de Luca Castello.
                </p>

                <ListGroup className="mt-4">
                  <ListGroupItem className="border-0 ps-0">
                    <p className="choose__us-title d-flex align-items-center gap-2">
                      <i className="ri-checkbox-circle-line"></i> Des
                      pâtisseries fraîches et savoureuses
                    </p>
                    <p className="choose__us-desc">
                      Préparées avec les meilleurs ingrédients pour garantir une
                      saveur authentique et irrésistible.
                    </p>
                  </ListGroupItem>

                  <ListGroupItem className="border-0 ps-0">
                    <p className="choose__us-title d-flex align-items-center gap-2">
                      <i className="ri-checkbox-circle-line"></i> Un soutien de
                      qualité
                    </p>
                    <p className="choose__us-desc">
                      Nous sommes à votre écoute, prêts à répondre à vos besoins
                      et à vous conseiller.
                    </p>
                  </ListGroupItem>

                  <ListGroupItem className="border-0 ps-0">
                    <p className="choose__us-title d-flex align-items-center gap-2">
                      <i className="ri-checkbox-circle-line"></i> Commandez de
                      n'importe où
                    </p>
                    <p className="choose__us-desc">
                      Peu importe où vous êtes, nous vous apportons nos
                      créations directement à votre porte.
                    </p>
                  </ListGroupItem>
                </ListGroup>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="home-menu" aria-labelledby="home-menu-title">
        <Container>
          <div className="home-menu-heading">
            <div>
              <p className="home-menu-eyebrow">À découvrir</p>
              <h2 id="home-menu-title">Un aperçu du menu</h2>
              <p>Une petite sélection, du croissant au dessert.</p>
            </div>
          </div>
          <Row className="g-4">
            {homeMenu.map((item) => (
              <Col lg="3" md="6" sm="6" xs="12" key={item.id}>
                <ProductCard item={item} />
              </Col>
            ))}
          </Row>
          <div className="home-menu-footer">
            <Link className="home-primary-button" to="/Menu">
              Voir tout le menu <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </Container>
      </section>

      <section>
        <Container>
          <Row className="align-items-center gy-4">
            <Col lg="6" md="6">
              <div className="testimonial">
                <h5 className="testimonial__subtitle mb-4">Témoignages</h5>
                <h2 className="testimonial__title mb-4">
                  Ce que nos <span>clients</span> en disent
                </h2>
                <p className="testimonial__desc">
                  Une sélection de courts extraits d’avis publics sur nos
                  boutiques. Retrouvez chaque témoignage complet et son contexte
                  dans la source.
                </p>

                <TestimonialSlider />
              </div>
            </Col>

            <Col lg="6" md="6">
              <figure className="home-testimonial-visual">
                <SourcePhoto
                  src="https://res.cloudinary.com/dxiwd3umo/image/upload/t_Restos-dz%2Cf_auto%2Cq_auto%2Cw_800%2Ch_600%2Cc_fill/v1728781011/2_zlfz0w.jpg"
                  fallback="/images/product_2.8.jpg"
                  alt="Tarte à la framboise Lucas Castello"
                  width="800"
                  height="600"
                  loading="lazy"
                />
                <figcaption>
                  Lucas Castello · Photo publiée sur Restos.dz ·{" "}
                  <a
                    href="https://www.restosdz.com/restaurant/lucas-castello_2"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Source
                  </a>
                </figcaption>
              </figure>
            </Col>
          </Row>
        </Container>
      </section>
    </Helmet>
  );
};

export default Home;
