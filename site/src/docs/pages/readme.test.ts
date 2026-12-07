import { readmeSection } from "./readme";

const README = "# pkg\n\nIntro.\n\n## Install\n\nRun it.\n\n### Detail\n\nMore.\n\n## Fonts\n\nLoad them.\n";

test("returns the body of a level-2 section, including its subsections", () => {
  expect(readmeSection(README, "Install")).toBe("Run it.\n\n### Detail\n\nMore.");
});

test("reads the last section to the end", () => {
  expect(readmeSection(README, "Fonts")).toBe("Load them.");
});

test("throws for a missing section, so a renamed README heading fails the build", () => {
  expect(() => readmeSection(README, "Nope")).toThrow('README has no "## Nope" section');
});
