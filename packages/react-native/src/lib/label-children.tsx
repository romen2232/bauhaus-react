import { Children, Fragment, isValidElement } from "react";
import type { ReactNode } from "react";
import { Text } from "react-native";
import type { StyleProp, TextStyle } from "react-native";
import { isInlineText } from "./inline-text";

const flatten = (nodes: ReactNode): ReactNode[] =>
  Children.toArray(nodes).flatMap((n) =>
    isValidElement(n) && n.type === Fragment ? flatten((n.props as { children?: ReactNode }).children) : [n],
  );

/**
 * React Native only renders strings inside <Text>. Flattens Fragments and wraps each run of adjacent
 * strings, numbers and inline-text elements (links, marks) in one label, like the single inline flow web
 * gives them. Any other element ends the run.
 */
export function labelChildren(children: ReactNode, labelStyle: StyleProp<TextStyle>): ReactNode[] {
  const out: ReactNode[] = [];
  let run: ReactNode[] = [];
  const flush = () => {
    if (run.length > 0) out.push(<Text key={`label-${out.length}`} style={labelStyle}>{run}</Text>);
    run = [];
  };
  for (const n of flatten(children)) {
    if (typeof n === "string" || typeof n === "number" || (isValidElement(n) && isInlineText(n))) run.push(n);
    else {
      flush();
      out.push(n);
    }
  }
  flush();
  return out;
}
