/** Sorted, de-duplicated class list of one element. */
const classesOf = (el: Element) => [...new Set((el.getAttribute("class") ?? "").split(/\s+/).filter(Boolean))].sort();

/**
 * One line per element in document order (root included): `"<tag> <sorted de-duplicated classes>"`,
 * or just `"<tag>"` when the element has no class. Used by the web characterization snapshots.
 */
export function classTree(root: Element): string[] {
  return [root, ...root.querySelectorAll("*")].map((el) => [el.tagName.toLowerCase(), ...classesOf(el)].join(" "));
}
