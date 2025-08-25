import globals from "globals";
import pluginJs from "@eslint/js";
import tseslint from "typescript-eslint";

/** @type {import('eslint').Linter.Config[]} */
export default [
  { files: ["**/*.{js,mjs,cjs,ts}"] },
  {
    languageOptions: { globals: globals.browser },
    rules: {
      "no-undef": "off",
    },
  },
  pluginJs.configs.recommended,
  ...tseslint.configs.recommended,
];

pluginJs.configs.recommended,
  next.configs.recommended,
  standard,
  tailwind.configs.recommended,
  typescript.configs.recommended,
  prettier;
