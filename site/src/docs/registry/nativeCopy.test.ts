import { REGISTRY } from "./index";
import { copyFor } from "./helpers";

/** Words that describe web behaviour or web APIs and are wrong, or meaningless, on React Native. */
export const WEB_ONLY_TERMS = new RegExp(
  [
    // Web props and DOM APIs
    "className", "onClick", "preventDefault", "\\baria-(?!label)[a-z]+", "\\bDOM\\b", "<[a-z]+>", 'role="',
    // HTML elements and landmarks native does not have
    "landmark", "\\banchor\\b", "article element", "\\bfigure\\b", "data table", "\\bh[1-6]\\b", "\\bspan\\b",
    "blockquote", "audio element", "captions track", "page outline", "state attribute",
    // Pointer and keyboard interaction
    "\\bhover", "keyboard", "arrow keys", "\\bEscape\\b", "\\bEnter\\b", "Space (toggles|flips|activates)", "arrow-key", "tab order", "\\bTab leaves",
    // Web styling and rendering
    "\\bCSS\\b", "Tailwind", "breakpoint", "focus ring", "scroll shrink", "shrinks to header size", "sticky",
    "client code", "server component", "use client", "prefers-reduced-motion", "React Aria", "desktop", "browser", "--[a-z]+-bh",
  ].join("|"),
  "i",
);

const copy = (slug: string, platform: "web" | "native") => {
  const c = copyFor(REGISTRY.find((e) => e.slug === slug)!, platform);
  return [c.purpose, ...(c.about ?? []), ...c.dos, ...c.donts, ...c.a11y];
};

test("the check reads the web copy too", () => {
  expect(copy("bottom-nav", "web").join(" ")).toMatch(WEB_ONLY_TERMS);
});

test.each(REGISTRY.map((e) => e.slug))("%s: native copy describes React Native, not the web", (slug) => {
  expect(copy(slug, "native").filter((t) => WEB_ONLY_TERMS.test(t))).toEqual([]);
});
