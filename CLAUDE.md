# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Purpose

Test-bed frontend project for trying out Claude-based PR review on GitHub (`kub938/claude-pr-review-test`, default branch `main`). The app itself is the stock Vite React-TS template; keep changes small and PR-sized so reviews are easy to evaluate.

## Commands

- `npm run dev` — Vite dev server with HMR
- `npm run build` — `tsc -b` type-check (project references) then `vite build` to `dist/`
- `npm run lint` — Oxlint (not ESLint); config in `.oxlintrc.json`
- `npm run preview` — serve the production build

There is no test runner configured yet.

## Stack & conventions

- React 19, TypeScript 7, Vite 8 with `@vitejs/plugin-react` (Oxc-based). React Compiler is not enabled.
- TS config is split: `tsconfig.app.json` covers `src/` (browser), `tsconfig.node.json` covers `vite.config.ts`; `tsconfig.json` only holds references.
- `tsconfig.app.json` enforces `noUnusedLocals`, `noUnusedParameters`, `verbatimModuleSyntax` (use `import type` for type-only imports), and `erasableSyntaxOnly` (no `enum`, `namespace`, or constructor parameter properties). The build fails on violations.
- Imports may include the `.tsx`/`.ts` extension (`allowImportingTsExtensions`), e.g. `import App from './App.tsx'`.
- Lint rules: `react/rules-of-hooks` is an error; `react/only-export-components` warns (keeps Fast Refresh working — component files should export only components, constants allowed).
- Entry: `index.html` → `src/main.tsx` (renders `<App />` in `StrictMode`) → `src/App.tsx`. Global styles in `src/index.css`, component styles in `src/App.css`; static assets in `src/assets/` (bundled) and `public/` (served as-is).
