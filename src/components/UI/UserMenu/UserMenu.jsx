import React, { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../AuthContext/AuthContext";
import "../../../styles/user-menu.css";
export default function UserMenu() {
  const { user, loading, logout } = useAuth();
  const [open, setOpen] = useState(false),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  const ref = useRef(null);
  const trigger = useRef(null);
  const location = useLocation();
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);
  useEffect(() => {
    function outside(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    function escape(e) {
      if (e.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, []);
  return (
    <div className="user-menu" ref={ref}>
      <button
        ref={trigger}
        type="button"
        className="user-icon icon-button"
        aria-label="My account"
        aria-expanded={open}
        aria-controls="account-panel"
        onClick={() => setOpen(!open)}
      >
        <i className="ri-user-line" aria-hidden="true" />
      </button>
      {open && (
        <div id="account-panel" className="dropdown-content">
          <div className="dropdown-items">
            {loading ? (
              <p>Loading…</p>
            ) : user ? (
              <>
                <p className="user-info">
                  Welcome, {user.user_metadata?.display_name || "Customer"}
                </p>
                <Link to="/Favorite">Favorites</Link>
                <button
                  disabled={busy}
                  onClick={async () => {
                    setBusy(true);
                    try {
                      await logout();
                      setOpen(false);
                    } catch (e) {
                      setError(e.message);
                    } finally {
                      setBusy(false);
                    }
                  }}
                >
                  Log out
                </button>
              </>
            ) : (
              <>
                <Link to="/login">Login</Link>
                <Link to="/register">Register</Link>
              </>
            )}
            {error && <p role="alert">{error}</p>}
          </div>
        </div>
      )}
    </div>
  );
}
