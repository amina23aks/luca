import React, { useEffect, useRef, useState } from "react";
import ReactSlick from "react-slick";
import reviews from "../../../assets/data/public-reviews.json";
import "../../../styles/slider.css";
const Slider = ReactSlick.default ?? ReactSlick;
export default function TestimonialSlider() {
  const sliderRef = useRef(null);
  const [paused, setPaused] = useState(false);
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
    if (paused || reducedMotion) sliderRef.current?.slickPause();
    else sliderRef.current?.slickPlay();
  }, [paused, reducedMotion]);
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
      <Slider
        ref={sliderRef}
        dots
        arrows={false}
        infinite
        autoplay={!paused && !reducedMotion}
        autoplaySpeed={5500}
        pauseOnHover
        pauseOnFocus
        pauseOnDotsHover
        speed={550}
        slidesToShow={1}
        slidesToScroll={1}
      >
        {reviews.map((review) => (
          <div key={review.id}>
            <figure className="public-review">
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
        ))}
      </Slider>
    </div>
  );
}
