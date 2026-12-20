import React, { createContext, useContext, useEffect, useState } from "react";
import { supabase, authConfigured } from "../../lib/supabase";
const Context = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(authConfigured);
  useEffect(() => {
    // Discard the old unsigned localStorage "user". It is never an identity.
    try {
      localStorage.removeItem("user");
    } catch {}
    if (!supabase) return;
    let active = true;
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      if (active) {
        setUser(session?.user || null);
        setLoading(false);
      }
    });
    return () => {
      active = false;
      data.subscription.unsubscribe();
    };
  }, []);
  async function login(email, password) {
    if (!supabase) throw new Error("Accounts are not enabled yet.");
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    if (error)
      throw new Error(
        "Login failed. Check your credentials and confirm your email address.",
      );
  }
  async function register(name, email, password) {
    if (!supabase) throw new Error("Accounts are not enabled yet.");
    const { error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: { display_name: name.trim() },
        emailRedirectTo: window.location.origin + "/login",
      },
    });
    if (error)
      throw new Error("Registration is unavailable. Please try again later.");
  }
  async function logout() {
    if (!supabase) return;
    const { error } = await supabase.auth.signOut();
    if (error) throw new Error("Logout failed. Please try again.");
    setUser(null);
  }
  return (
    <Context.Provider
      value={{
        user,
        loading,
        authConfigured,
        isAuthenticated: Boolean(user),
        login,
        register,
        logout,
      }}
    >
      {children}
    </Context.Provider>
  );
}
export const useAuth = () => useContext(Context);
