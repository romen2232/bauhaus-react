import { writeFileSync } from "node:fs";
import { buildThemeCss } from "@bauhaus/tokens";

// theme.css is generated from @bauhaus/tokens and committed, so the site and consumers can import it as-is.
writeFileSync(new URL("../src/theme.css", import.meta.url), buildThemeCss());
