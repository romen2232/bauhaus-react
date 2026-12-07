import { useEffect } from "react";
import ReactMarkdown from "react-markdown";
import { useLocation } from "react-router";
import remarkGfm from "remark-gfm";
import doc from "../../../../docs/bauhaus-principles.md?raw";
import { MARKDOWN } from "./markdown";

/** The research doc, rendered as-is. Scrolls to `#pN` targets. */
export function Principles() {
  const { hash } = useLocation();
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash]);
  return (
    <article className="flex min-w-0 max-w-4xl flex-col gap-4 px-4 py-8 md:px-8">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={MARKDOWN}>
        {doc}
      </ReactMarkdown>
    </article>
  );
}
