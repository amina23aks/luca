import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";

import { Container, Row, Col } from "reactstrap";

import products, { categories, collectionLabels } from "../lib/catalog";
import ProductCard from "../components/UI/product-card/ProductCard";
import ReactPaginateModule from "react-paginate";

import foodCategoryImg01 from "../assets/images/cake.png";
import foodCategoryImg02 from "../assets/images/Tarte.png";
import foodCategoryImg03 from "../assets/images/Viennoiserie.png";
import foodCategoryImg04 from "../assets/images/Entremets.png";

import "../styles/all-foods.css";
import "../styles/pagination.css";

// Support the package's CommonJS default export in development and Vite builds.
const ReactPaginate = ReactPaginateModule.default ?? ReactPaginateModule;

const AllFoods = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [params, setParams] = useSearchParams();
  const category = (params.get("category") || "ALL").toUpperCase();
  const collection = params.get("collection") || "";
  const setCategory = (value) => {
    setPageNumber(0);
    setParams(value === "ALL" ? {} : { category: value });
  };
  const [pageNumber, setPageNumber] = useState(0);

  // Filter products by search term and category
  const filteredProducts = products.filter((item) => {
    const matchesCategory =
      category === "ALL" || item.category.toUpperCase() === category;
    const matchesSearch = searchTerm
      ? item.title.toLowerCase().includes(searchTerm.toLowerCase())
      : true;
    return (
      matchesCategory &&
      matchesSearch &&
      (!collection || item.family === collection)
    );
  });

  // Pagination logic
  const productPerPage = 12;
  const visitedPage = pageNumber * productPerPage;
  const displayPage = filteredProducts.slice(
    visitedPage,
    visitedPage + productPerPage,
  );

  const pageCount = Math.ceil(filteredProducts.length / productPerPage);

  const changePage = ({ selected }) => {
    setPageNumber(selected);
  };

  return (
    <section>
      <Container>
        <Row>
          {/* Search Input */}
          <Col lg="6" md="6" sm="6" xs="12">
            <div className="search__widget d-flex align-items-center justify-content-between">
              <input
                type="text"
                placeholder="Je cherche...."
                value={searchTerm}
                aria-label="Search menu"
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setPageNumber(0);
                }}
              />
              <span>
                <i className="ri-search-line"></i>
              </span>
            </div>
          </Col>

          {/* Category Filter Buttons */}
          <Col lg="12" className="mb-5">
            <div className="food__category d-flex align-items-center justify-content-center gap-2">
              {["All", ...categories].map((name) => (
                <button
                  key={name}
                  aria-pressed={category === name.toUpperCase()}
                  className={
                    category === name.toUpperCase() ? "foodBtnActive" : ""
                  }
                  onClick={() =>
                    setCategory(name === "All" ? "ALL" : name.toUpperCase())
                  }
                >
                  {name}
                </button>
              ))}
            </div>
          </Col>

          <Col lg="12">
            <p className="menu-price-note">
              Published menu prices are indicative. Older products keep their
              original prototype prices, clearly marked. Availability is
              confirmed with the boutique.
            </p>
            {category !== "ALL" && (
              <div className="menu-collections">
                <button
                  aria-pressed={!collection}
                  onClick={() => {
                    setPageNumber(0);
                    setParams({ category });
                  }}
                >
                  All varieties
                </button>
                {Object.entries(collectionLabels)
                  .filter(([key]) =>
                    products.some(
                      (p) =>
                        p.family === key &&
                        p.category.toUpperCase() === category,
                    ),
                  )
                  .map(([key, label]) => (
                    <button
                      key={key}
                      aria-pressed={collection === key}
                      onClick={() => {
                        setPageNumber(0);
                        setParams({ category, collection: key });
                      }}
                    >
                      {label}
                    </button>
                  ))}
              </div>
            )}
          </Col>
          {/* Display Products */}
          {displayPage.map((item) => (
            <Col lg="3" md="4" sm="6" xs="6" key={item.id} className="mb-4">
              <p className="menu-product-family">{item.familyLabel}</p>
              <ProductCard item={item} />
            </Col>
          ))}

          {/* Pagination */}
          <div>
            {pageCount > 0 ? (
              <ReactPaginate
                forcePage={pageNumber}
                pageCount={pageCount}
                onPageChange={changePage}
                previousLabel={"Prev"}
                nextLabel={"Next"}
                containerClassName="paginationBttns"
              />
            ) : (
              <p>No products match your search.</p>
            )}
          </div>
        </Row>
      </Container>
    </section>
  );
};

export default AllFoods;
