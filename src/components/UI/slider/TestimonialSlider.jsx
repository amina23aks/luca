import React, { useEffect, useState } from "react";
import reviews from "../../../assets/data/public-reviews.json";
import "../../../styles/slider.css";
export default function TestimonialSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  useEffect(() => {
    const preference = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!preference) return;
    const update = () => setReducedMotion(preference.matches);
    update();
    preference.addEventListener?.("change", update);
    return () => preference.removeEventListener?.("change", update);
  }, []);
  useEffect(() => {
    if (paused || hovered || focused || reducedMotion) return;
    const timer = window.setInterval(
      () => setIndex((value) => (value + 1) % reviews.length),
      5500,
    );
    return () => window.clearInterval(timer);
  }, [paused, hovered, focused, reducedMotion]);
  const review = reviews[index];
  return (
    <div className="public-reviews" aria-label="Extraits d’avis publics">
      {!reducedMotion && (
        <div className="review-playback-controls">
          <button
            type="button"
            aria-pressed={paused}
            aria-label={
              paused
                ? "Reprendre le défilement des avis"
                : "Mettre en pause le défilement des avis"
            }
            onClick={() => setPaused((value) => !value)}
          >
            <i
              className={paused ? "ri-play-mini-line" : "ri-pause-mini-line"}
              aria-hidden="true"
            />
            {paused ? "Reprendre" : "Pause"}
          </button>
        </div>
      )}
      <div
        className="public-review-display"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocusCapture={() => setFocused(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget))
            setFocused(false);
        }}
      >
        <div aria-live={paused || reducedMotion ? "polite" : "off"}>
          <figure className="public-review" key={review.id}>
            <span className="public-review-mark" aria-hidden="true">
              “
            </span>
            <blockquote className="review__text">{review.quote}</blockquote>
            <figcaption>
              <strong>{review.author}</strong>
              <span>{review.branch}</span>
              {review.date && (
                <time dateTime={review.date}>{review.dateLabel}</time>
              )}
              <a href={review.url} target="_blank" rel="noopener noreferrer">
                Lire l’avis complet ↗
              </a>
              <small>{review.sourceLabel} · Extrait</small>
            </figcaption>
          </figure>
        </div>
        <div className="public-review-dots" aria-label="Choisir un avis">
          {reviews.map((item, position) => (
            <button
              key={item.id}
              type="button"
              aria-label={`Afficher l’avis ${position + 1}`}
              aria-pressed={index === position}
              onClick={() => setIndex(position)}
            >
              <span aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
