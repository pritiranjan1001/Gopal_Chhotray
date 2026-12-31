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
    "docs/**",
    "books & book covers-20261230T090756Z-1-001/**",
    "drama & opera-20261230T090759Z-1-002/**",
    "letters-20261230T090802Z-1-001/**",
    "Life-20261230T090805Z-1-001/**",
    "manuscript-20261230T090809Z-1-001/**",
    "photos-20261230T090815Z-1-001/**",
    "works by GC-20261230T093259Z-1-001/**",
    "works on GC-20261230T090827Z-1-001/**",
  ]),
]);

export default eslintConfig;
