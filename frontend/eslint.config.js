import js from '@eslint/js' // JS ESLint тохиргоо
import globals from 'globals' // бодит глобал хувьсагчид
import reactHooks from 'eslint-plugin-react-hooks' // React hook шалгагч
import reactRefresh from 'eslint-plugin-react-refresh' // vite react refresh утга
import { defineConfig, globalIgnores } from 'eslint/config' // ESLint-ийн үндсэн тохиргоо функцууд

export default defineConfig([
  globalIgnores(['dist']), // dist хавтасг ийг үл тоомсорлох
  {
    files: ['**/*.{js,jsx}'], // js/ jsx файлуудад
    extends: [
      js.configs.recommended, // үндсэн зөвлөмж
      reactHooks.configs.flat.recommended, // React hook дүрмүүд
      reactRefresh.configs.vite, // Vite React Refresh
    ],
    languageOptions: {
      ecmaVersion: 2020, // ECMA версииг заах
      globals: globals.browser, // браузерийн глобал хувьсагчид
      parserOptions: {
        ecmaVersion: 'latest',
        ecmaFeatures: { jsx: true },
        sourceType: 'module',
      },
    },
    rules: {
      'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]' }], // ашиглагдаагүй хувьсагч дахь дүрэм
    },
  },
])
