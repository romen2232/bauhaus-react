import { createRequire } from "node:module";
import { dirname } from "node:path";

// The shared core package resolves its own copy of React (and of react-stately's peer). React Native pins
// 19.3.0, so every `react` import in a test must be that one or hooks see a null dispatcher.
const react = dirname(createRequire(import.meta.url).resolve("react/package.json"));

export default {
  preset: "jest-expo",
  // The first test of a file pays for the Babel transform: on a cold cache that exceeds Jest's 5 s default.
  testTimeout: 30_000,
  moduleNameMapper: { "^react$": `${react}/index.js`, "^react/(.*)$": `${react}/$1` },
  testMatch: ["<rootDir>/src/**/*.test.{ts,tsx}"],
  // Private workspace packages are source (.ts): they are linked outside node_modules, so Babel transforms them.
  transformIgnorePatterns: [
    "node_modules/(?!(?:.pnpm/)?((jest-)?react-native|@react-native(-community)?|expo(nent)?|@expo(nent)?/.*|@expo-google-fonts/.*|react-navigation|@react-navigation/.*|@sentry/react-native|native-base|react-native-svg))",
  ],
};
