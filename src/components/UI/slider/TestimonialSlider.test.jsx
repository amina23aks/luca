import React from "react";
import { it, expect, vi } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import TestimonialSlider from "./TestimonialSlider";
it("rotates public reviews and resumes rotation after an explicit pause", () => {
  vi.useFakeTimers();
  try {
    const { container, unmount } = render(<TestimonialSlider />);
    const currentAuthor = () =>
      container.querySelector(".public-review strong")?.textContent;
    expect(currentAuthor()).toBe("Abdelkader. B");
    act(() => vi.advanceTimersByTime(6200));
    expect(currentAuthor()).toBe("AD Daoud");
    fireEvent.click(
      screen.getByRole("button", {
        name: "Mettre en pause le défilement des avis",
      }),
    );
    act(() => vi.advanceTimersByTime(12000));
    expect(currentAuthor()).toBe("AD Daoud");
    fireEvent.click(
      screen.getByRole("button", { name: "Reprendre le défilement des avis" }),
    );
    act(() => vi.advanceTimersByTime(6200));
    expect(currentAuthor()).toBe("Samia BENBELKHEIR");
    unmount();
  } finally {
    vi.useRealTimers();
  }
});
