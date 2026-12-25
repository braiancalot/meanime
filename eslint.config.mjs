import js from "@eslint/js";
import vitest from "@vitest/eslint-plugin";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier/flat";
import { defineConfig, globalIgnores } from "eslint/config";

const eslintConfig = defineConfig([
  {
    files: ["**/*.{js,mjs,ts,tsx}"],
    plugins: { js },
    extends: ["js/recommended"],
  },
  ...nextVitals,
  ...nextTypescript,
  {
    files: ["tests/**", "src/**/*.test.ts"],
    extends: [vitest.configs.recommended],
  },
  prettier,
  globalIgnores([".next/**", ".agents/**", ".claude/**", "next-env.d.ts"]),
]);

export default eslintConfig;
