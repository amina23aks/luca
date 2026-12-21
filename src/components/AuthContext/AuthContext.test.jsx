import React from "react";
import { vi, it, expect, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
const fake = vi.hoisted(() => ({
  callback: null,
  signInWithPassword: vi.fn(),
  signUp: vi.fn(),
  signOut: vi.fn(),
  unsubscribe: vi.fn(),
}));
vi.mock("../../lib/supabase", () => ({
  authConfigured: true,
  supabase: {
    auth: {
      onAuthStateChange: (cb) => {
        fake.callback = cb;
        cb("INITIAL_SESSION", null);
        return { data: { subscription: { unsubscribe: fake.unsubscribe } } };
      },
      signInWithPassword: fake.signInWithPassword,
      signUp: fake.signUp,
      signOut: fake.signOut,
    },
  },
}));
import { AuthProvider } from "./AuthContext";
import AuthForm from "../UI/AuthForm";
beforeEach(() => {
  vi.clearAllMocks();
});
it("shows a generic error from real credential validation and does not create a user", async () => {
  fake.signInWithPassword.mockResolvedValue({ error: { message: "invalid" } });
  render(
    <MemoryRouter>
      <AuthProvider>
        <AuthForm />
      </AuthProvider>
    </MemoryRouter>,
  );
  fireEvent.change(screen.getByLabelText("Email"), {
    target: { value: "person@example.com" },
  });
  fireEvent.change(screen.getByLabelText(/^Password/), {
    target: { value: "wrong-password" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Login" }));
  await waitFor(() =>
    expect(fake.signInWithPassword).toHaveBeenCalledWith({
      email: "person@example.com",
      password: "wrong-password",
    }),
  );
  expect(await screen.findByRole("alert")).toHaveTextContent("Login failed");
  expect(localStorage.getItem("user")).toBeNull();
});
it("checks password confirmation before calling registration", () => {
  render(
    <MemoryRouter>
      <AuthProvider>
        <AuthForm mode="register" />
      </AuthProvider>
    </MemoryRouter>,
  );
  fireEvent.change(screen.getByLabelText("Full Name"), {
    target: { value: "Amina" },
  });
  fireEvent.change(screen.getByLabelText("Email"), {
    target: { value: "person@example.com" },
  });
  fireEvent.change(screen.getByLabelText(/^Password/), {
    target: { value: "long-passphrase-value" },
  });
  fireEvent.change(screen.getByLabelText("Confirm Password"), {
    target: { value: "different-password" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Sign Up" }));
  expect(screen.getByRole("alert")).toHaveTextContent("do not match");
  expect(fake.signUp).not.toHaveBeenCalled();
});
