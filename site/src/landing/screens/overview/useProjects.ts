import { useHref, useLinkClickHandler } from "react-router";

/** A project card renders a plain `<a>`, so it gets a basename-aware href and a client-side click. */
function useRouteLink(to: string) {
  return { href: useHref(to), onClick: useLinkClickHandler<HTMLAnchorElement>(to) };
}

/** The two cards of the overview screen, shared by every look, each linked to a docs route. */
export function useProjects() {
  const components = useRouteLink("/docs/components/button");
  const native = useRouteLink("/docs/getting-started/install");
  return [
    { ...components, initial: "C", title: "Components", description: "Buttons, forms, overlays and charts in three looks.", tag: "Web" },
    { ...native, initial: "N", title: "Native", description: "The same looks for React Native and Expo.", tag: "Mobile" },
  ];
}
