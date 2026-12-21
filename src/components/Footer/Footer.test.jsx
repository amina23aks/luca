import React from "react";
import { it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Footer from "./Footer";
it("keeps the requested author credit and avoids invented contact or opening-hour claims", () => {
  render(
    <MemoryRouter>
      <Footer />
    </MemoryRouter>,
  );
  expect(
    screen.getByRole("link", { name: /Administration démo/ }),
  ).toHaveAttribute("href", "/admin-demo");
  expect(screen.getByRole("link", { name: "05 49 65 11 72" })).toHaveAttribute(
    "href",
    "tel:+213549651172",
  );
  expect(screen.queryByText(/Off day/)).not.toBeInTheDocument();
  expect(
    screen.queryByText("lucascastello69500@gmail.com"),
  ).not.toBeInTheDocument();
  expect(screen.getByText(/Réalisé par Amina\./)).toBeInTheDocument();
  expect(
    screen.getByRole("link", { name: "TikTok Lucas Castello" }),
  ).toHaveAttribute("href", "https://www.tiktok.com/@lucascastellodz");
  expect(
    screen.queryByText(
      /Abdelhak|Prototype Front-end indépendant|sans affiliation officielle/,
    ),
  ).not.toBeInTheDocument();
});
