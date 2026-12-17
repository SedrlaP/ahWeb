import js from "@eslint/js"
import globals from "globals"
import react from "@eslint-react/eslint-plugin"
import { defineConfig } from "eslint/config"
import hooks from "eslint-plugin-react-hooks"
import refresh from "eslint-plugin-react-refresh"

export default defineConfig([
  { ignores: ["dist/**"] },
  js.configs.recommended,
  {
    files: ["**/*.{js,jsx}"],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    extends: [react.configs.recommended, hooks.configs.flat.recommended],
  },
  {
    files: ["**/*.jsx"],
    // The entry point mounts the router and has no component exports to refresh.
    ignores: ["src/main.jsx"],
    plugins: { "react-refresh": refresh },
    rules: {
      "react-refresh/only-export-components": [
        "warn",
        { allowConstantExport: true },
      ],
    },
  },
])
