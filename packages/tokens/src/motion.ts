export const animate = {
  spin: "bh-spin 8s linear infinite",
  slide: "bh-slide 6s linear infinite",
  grow: "bh-grow 6s linear infinite",
  wordmark: "bh-wordmark linear both",
} as const;

/** The four `@keyframes` blocks, indented for placement inside `@theme static`. */
export const keyframesCss = `  @keyframes bh-spin {
    to {
      transform: rotate(360deg);
    }
  }

  @keyframes bh-slide {
    0%,
    100% {
      left: 0%;
    }
    50% {
      left: 100%;
    }
  }

  @keyframes bh-grow {
    0%,
    100% {
      scale: 0.4 1;
    }
    50% {
      scale: 1 1;
    }
  }

  @keyframes bh-wordmark {
    to {
      scale: 0.25;
    }
  }`;
