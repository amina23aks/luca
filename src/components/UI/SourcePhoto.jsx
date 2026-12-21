import React from "react";
// Display the unaltered merchant photograph; fall back to an existing product photo.
export default function SourcePhoto({ fallback, ...props }) {
  return (
    <img
      {...props}
      referrerPolicy="no-referrer"
      onError={(event) => {
        if (event.currentTarget.dataset.fallbackUsed) return;
        event.currentTarget.dataset.fallbackUsed = "true";
        event.currentTarget.src = fallback;
      }}
    />
  );
}
