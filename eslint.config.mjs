import js from "@eslint/js";
import globals from "globals";

export default [
  { ignores: ["node_modules/**", "dist/**"] },
  {
    files: ["scripts/**/*.js", "*.config.js"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: { ...globals.browser }
    },
    rules: {
      ...js.configs.recommended.rules,
      "no-console": "warn",
      "no-alert": "error",
      "no-var": "error",
      "prefer-const": "error"
    }
  }
];
