import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../AuthContext/AuthContext";
import { supabase } from "../../lib/supabase";
export default function Comments({ productId }) {
  const { user, loading, authConfigured } = useAuth();
  const [comments, setComments] = useState([]),
    [message, setMessage] = useState(""),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  useEffect(() => {
    if (!supabase) return;
    let active = true;
    supabase
      .from("product_comments")
      .select("id,display_name,body,created_at")
      .eq("product_id", productId)
      .eq("status", "approved")
      .order("created_at", { ascending: false })
      .limit(20)
      .then(({ data, error }) => {
        if (!active) return;
        if (error) setError("Comments are temporarily unavailable.");
        else setComments(data || []);
      });
    return () => {
      active = false;
    };
  }, [productId]);
  async function submit(e) {
    e.preventDefault();
    if (!supabase || !user?.email_confirmed_at || busy) return;
    const form = e.currentTarget;
    const body = String(new FormData(form).get("comment") || "").trim();
    if (body.length < 10) {
      setError("Write at least 10 characters.");
      return;
    }
    setBusy(true);
    setError("");
    setMessage("");
    try {
      const { error } = await supabase.from("product_comments").insert({
        product_id: productId,
        body,
        display_name: (user.user_metadata?.display_name || "Customer").slice(
          0,
          60,
        ),
      });
      if (error) throw error;
      form.reset();
      setMessage("Thank you! Your comment has been submitted for moderation.");
    } catch {
      setError(
        "Could not submit. You may have already commented on this product.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="product-comments" aria-labelledby="comments-heading">
      <h2 id="comments-heading">Customer comments</h2>
      <p>Share your experience. Comments are reviewed before publication.</p>
      {!authConfigured ? (
        <p className="prototype-status">
          Public comments are not enabled on this prototype yet.
        </p>
      ) : (
        <>
          {comments.length ? (
            comments.map((c) => (
              <article className="comment" key={c.id}>
                <strong>{c.display_name}</strong>
                <time dateTime={c.created_at}>
                  {new Date(c.created_at).toLocaleDateString("en-GB")}
                </time>
                <p>{c.body}</p>
              </article>
            ))
          ) : (
            <p>No comments have been published yet.</p>
          )}
          {loading ? (
            <p>Checking your account…</p>
          ) : !user ? (
            <p>
              <Link to="/login">Log in</Link> to share your experience.
            </p>
          ) : !user.email_confirmed_at ? (
            <p>Confirm your email before leaving a comment.</p>
          ) : (
            <form onSubmit={submit}>
              <label htmlFor="product-comment">Your comment</label>
              <textarea
                id="product-comment"
                name="comment"
                rows={4}
                minLength={10}
                maxLength={1000}
                required
                disabled={busy}
              />
              <small>
                10–1,000 characters. Please leave out personal contact details.
              </small>
              <button type="submit" className="submit" disabled={busy}>
                {busy ? "Submitting…" : "Submit comment"}
              </button>
            </form>
          )}
        </>
      )}
      {message && <p role="status">{message}</p>}
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
    </section>
  );
}
