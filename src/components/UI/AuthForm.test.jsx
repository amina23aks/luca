import React from "react";
import { it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import AuthForm from "./AuthForm";
import { AuthProvider } from "../AuthContext/AuthContext";
it("never simulates successful authentication or sends a password when unconfigured", () => {
  localStorage.setItem("user", JSON.stringify({ name: "Fake" }));
  render(
    <MemoryRouter>
      <AuthProvider>
        <AuthForm />
      </AuthProvider>
    </MemoryRouter>,
  );
  expect(
    screen.queryByRole("link", { name: /Back to Menu/ }),
  ).not.toBeInTheDocument();
  expect(screen.queryByText("A little sweetness.")).not.toBeInTheDocument();
  expect(
    screen.getByRole("heading", { level: 1, name: "Welcome back" }),
  ).toBeInTheDocument();
  expect(screen.getByText(/Accounts are not enabled/)).toBeInTheDocument();
  expect(screen.getByLabelText("Email")).toBeDisabled();
  expect(screen.getByRole("button", { name: "Login" })).toBeDisabled();
  expect(localStorage.getItem("user")).toBeNull();
});
