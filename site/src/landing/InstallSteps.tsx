import { useLook } from "../look/LookContext";
import { PACKAGE_NAME, usePlatform, type Platform } from "../platform/PlatformContext";
import { CopyButton } from "../shell/CopyButton";

type Step = { title: string; code: string };

const NATIVE_FONTS = `import { useFonts } from "expo-font";
import { Outfit_400Regular, Outfit_700Bold, Outfit_800ExtraBold } from "@expo-google-fonts/outfit";
import { Inter_400Regular, Inter_700Bold } from "@expo-google-fonts/inter";
import { InterTight_400Regular, InterTight_700Bold } from "@expo-google-fonts/inter-tight";

const [loaded] = useFonts({
  "Outfit-Regular": Outfit_400Regular,
  "Outfit-Bold": Outfit_700Bold,
  "Outfit-Black": Outfit_800ExtraBold,
  "Inter-Regular": Inter_400Regular,
  "Inter-Bold": Inter_700Bold,
  "InterTight-Regular": InterTight_400Regular,
  "InterTight-Bold": InterTight_700Bold,
});`;

const STEPS: Record<Platform, { label: string; steps: Step[] }> = {
  web: {
    label: "React and Tailwind CSS",
    steps: [
      { title: "Install", code: "pnpm add bauhaus-react" },
      {
        title: "Add the theme",
        code: '@import "tailwindcss";\n@import "bauhaus-react/theme.css";\n@source "../node_modules/bauhaus-react/dist";',
      },
      { title: "Use a component", code: 'import { ButtonPlayful } from "bauhaus-react";\n\n<ButtonPlayful href="/start">Get started</ButtonPlayful>' },
    ],
  },
  native: {
    label: "React Native and Expo",
    steps: [
      {
        title: "Install",
        code: "npm install bauhaus-react-native\nnpx expo install react-native-svg react-native-reanimated react-native-worklets expo-font",
      },
      { title: "Register the fonts", code: NATIVE_FONTS },
      {
        title: "Use a component",
        code: 'import { ButtonPlayful } from "bauhaus-react-native";\n\n<ButtonPlayful onPress={start}>Get started</ButtonPlayful>',
      },
    ],
  },
};

/** Three steps for each package; the one the docs are set to comes first. */
export function InstallSteps() {
  const { look } = useLook();
  const { platform } = usePlatform();
  const order: Platform[] = platform === "native" ? ["native", "web"] : ["web", "native"];
  return (
    <section aria-label="Install in 3 steps" className="border-t border-bh-ink bg-bh-paper px-4 py-12 md:px-8">
      <h2 className="font-bh-grotesk text-4xl tracking-[-0.03em] md:text-6xl">Install in 3 steps</h2>
      {order.map((p) => (
        <div key={p} className="mt-10 first-of-type:mt-8">
          <h3 className="flex flex-wrap items-baseline gap-x-3 font-bh-grotesk text-2xl tracking-[-0.02em]">
            <code className="font-bh-mono text-xl">{PACKAGE_NAME[p]}</code>
            <span className="text-base text-bh-muted-text">{STEPS[p].label}</span>
          </h3>
          <ol aria-label={PACKAGE_NAME[p]} className="mt-4 grid grid-cols-[minmax(0,1fr)] gap-6 md:grid-cols-3">
            {STEPS[p].steps.map((step, i) => (
              <li key={step.title} className="flex flex-col gap-3">
                <span className="flex items-baseline justify-between font-bh-grotesk">
                  <span className="text-lg">
                    <span className="mr-2 text-bh-muted-text">0{i + 1}</span>
                    {step.title}
                  </span>
                  <CopyButton text={step.code} />
                </span>
                <pre className={`grow overflow-x-auto border-2 border-bh-ink bg-bh-ink p-4 font-bh-mono text-xs leading-relaxed text-bh-paper ${look === "soft" ? "rounded-bh-soft" : ""}`}>
                  <code>{step.code}</code>
                </pre>
              </li>
            ))}
          </ol>
        </div>
      ))}
    </section>
  );
}
