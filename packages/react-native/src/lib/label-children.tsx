import { Children, Fragment, isValidElement } from "react";
import type { ReactNode } from "react";
import { Text } from "react-native";
import type { StyleProp, TextStyle } from "react-native";

const flatten = (nodes: ReactNode): ReactNode[] =>
  Children.toArray(nodes).flatMap((n) =>
    isValidElement(n) && n.type === Fragment ? flatten((n.props as { children?: ReactNode }).children) : [n],
  );

/**
 * React Native only renders strings inside <Text>. Flattens Fragments and wraps each run of adjacent
 * strings and numbers in one label, like the single text item a web flex container makes of them.
 */
export function labelChildren(children: ReactNode, labelStyle: StyleProp<TextStyle>): ReactNode[] {
  const out: ReactNode[] = [];
  let run = "";
  const flush = () => {
    if (run !== "") out.push(<Text key={`label-${out.length}`} style={labelStyle}>{run}</Text>);
    run = "";
  };
  for (const n of flatten(children)) {
    if (typeof n === "string" || typeof n === "number") run += n;
    else {
      flush();
      out.push(n);
    }
  }
  flush();
  return out;
}
