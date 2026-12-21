import React from "react";
import ReactSlick from "react-slick";
import reviews from "../../../assets/data/public-reviews.json";
import "../../../styles/slider.css";
const Slider = ReactSlick.default ?? ReactSlick;
export default function TestimonialSlider() {
  return (
    <div className="public-reviews" aria-label="Extraits d’avis publics">
      <Slider
        dots
        arrows={false}
        infinite={false}
        autoplay={false}
        speed={350}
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
