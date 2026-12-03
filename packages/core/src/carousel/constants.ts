/** The arrows on the previous and next buttons. */
export const CAROUSEL_GLYPH = { prev: "←", next: "→" } as const;

export const CAROUSEL_LABELS = { prev: "Previous slide", next: "Next slide" } as const;

/** The polite status read after a move. A carousel with no slides reads "Slide 0 of 0". */
export const carouselStatus = (index: number, count: number): string => `Slide ${count === 0 ? 0 : index + 1} of ${count}`;
