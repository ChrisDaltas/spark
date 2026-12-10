import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Saved copies of graphon.ai pages and bundles: reference material, not our source.
    "research/**",
    // The original widget kit as delivered (a separate Vite app). Its source now lives in src/spark-widgets.
    "Spark Widgets/**",
    // The vendored widget code inside the app: kept as delivered so updates drop in.
    // Our own files (motion/widget.tsx, motion/lazy-widget.tsx, provider.tsx, library.ts) stay linted.
    // Same split as the token check's SKIP list in scripts/check-tokens.mjs.
    "src/spark-widgets/widgets/**",
    "src/spark-widgets/kit/**",
    "src/spark-widgets/lib/**",
    "src/spark-widgets/catalog/**",
    "src/spark-widgets/motion/animated-number.tsx",
  ]),
]);

export default eslintConfig;
