import js from "@eslint/js";
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';

export default [
  {
    ignores: [
      "node_modules/",
      "dist/",
      "build/",
      "public/"
    ]
  },
  js.configs.recommended,
  {
    files: ['*.js', '*.jsx', "src/**/*.jsx", "src/**/*.js"],
    ignores: ["dist/"],
    plugins: {
      react,
      reactHooks
    },
    languageOptions: {
      parserOptions: {
        ecmaFeatures: {
          jsx: true
        }
      },
      globals: {
        document: "readonly",
        window: "readonly",
        localStorage: "readonly",
        console: "readonly",
        sessionStorage: "readonly",
        alert: "readonly"
      }
    },
    rules: {
      // "no-console": "error", // 最后再加上吧
      "semi": ["error", "always"],
      "react/jsx-uses-react": "error",
      "react/jsx-uses-vars": "error",
      "react/react-in-jsx-scope": "off",
      "reactHooks/rules-of-hooks": "error",
      "reactHooks/exhaustive-deps": "warn"
    }
  },
];