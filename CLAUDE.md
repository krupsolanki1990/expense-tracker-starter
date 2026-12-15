# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project context

Starter project for a Claude Code course: a React expense tracker that **intentionally** ships with a bug, a poor UI, and messy code, all meant to be fixed step by step. Don't assume existing patterns are conventions to follow.

## Commands

```bash
npm install      # required first; `vite: command not found` means this was skipped
npm run dev      # Vite dev server at http://localhost:5173 (HMR)
npm run build    # production build to dist/
npm run preview  # serve the production build
npm run lint     # ESLint (flat config, eslint.config.js)
```

No test framework is configured yet.

## Architecture

- React 19 + Vite 7, plain JavaScript (JSX), no TypeScript, router, or state library.
- `src/main.jsx` mounts `<App />` in `StrictMode`.
- The whole app lives in `src/App.jsx`, a single component that holds all state with `useState`: the transactions list (hard-coded seed data, not saved anywhere, so it resets on reload), form fields, and the type and category filters. It works out the totals (income, expenses, balance) and the filtered list on every render. Styles are in `src/App.css` (component) and `src/index.css` (global).
- Transaction shape: `{ id, description, amount, type: "income" | "expense", category, date: "YYYY-MM-DD" }`. Categories come from the `categories` array in `App.jsx`, which both the add form and the category filter use.

## Known issues

- `amount` is stored as a **string** (in the seed data and from the form input), so the `reduce` totals concatenate strings instead of adding numbers. This is most likely the intentional bug the README mentions.
- The seed entry "Freelance Work" has category `salary` but type `expense`, which looks like a data mistake.

## Lint notes

- `no-unused-vars` ignores names that match `^[A-Z_]`.
- `eslint-plugin-react-refresh` (Vite preset) warns when a component file exports anything besides components.
