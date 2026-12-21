import React from "react";
import { it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Footer from "./Footer";
it("makes the independent prototype status clear and avoids invented contact or opening-hour claims", () => {
  render(
    <MemoryRouter>
      <Footer />
    </MemoryRouter>,
  );
  expect(screen.getByText(/sans affiliation officielle/)).toBeInTheDocument();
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
  expect(screen.getByText(/Amina et Abdelhak/)).toBeInTheDocument();
});
