# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project context

Starter project for a Claude Code course: a React expense tracker that **intentionally** ships with a bug, a poor UI, and messy code, all meant to be fixed step by step. The totals bug is fixed and the single large component has been split into child components (see Architecture). The UI and the rest of the code haven't been cleaned up yet, so don't assume existing patterns are conventions to follow.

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
- `src/App.jsx` owns the transactions list and the `categories` array, and passes them down:
  - `Summary.jsx` receives `transactions` and works out the income, expense and balance totals.
  - `TransactionForm.jsx` keeps its own form state and calls `onAdd(transaction)` to add a transaction.
  - `TransactionList.jsx` keeps its own type and category filter state and shows the filtered table. A "Reset filters" button appears only when a filter isn't "all". Each row's Delete button saves that transaction in `pendingDelete` state, which opens a `ConfirmDialog`. Confirming calls `onDelete(id)`, and `App` removes the transaction from state.
  - `ConfirmDialog.jsx` is a reusable modal built on the native `<dialog>` element (`showModal()` is driven by the `open` prop). Escape and backdrop clicks call `onCancel`. Use it instead of `window.confirm`/`alert`.
- **Persistence:** transactions are saved to localStorage under the key `finance-tracker.transactions` by `src/useLocalStorage.js`, a hook that works like `useState`. It reads storage once on mount and writes on every change. `SAMPLE_TRANSACTIONS` in `App.jsx` is used only when nothing is stored or the stored value can't be read. To get the sample data back, delete the key in DevTools → Application → Local Storage. Filter selections aren't saved.
- localStorage is per browser and per address (port included), so `vite.config.js` fixes the dev server at port 5173 with `strictPort: true`. If that port is busy, Vite fails instead of quietly moving to another port where the saved data wouldn't show.
- Data flows one way: state that more than one component needs (transactions, categories) lives in `App` and goes down as props, and children report changes back through callbacks (`onAdd`, `onDelete`). State that only one component uses, such as form fields and filters, stays in that component.
- Totals and the filtered list are worked out on each render from `transactions`, never stored in state.
- Components sit directly in `src/`, one per file, each with a single default export (which keeps `react-refresh` happy). Shared constants such as `categories` are passed as props rather than imported from a component file.
- Styles are in `src/App.css` (component) and `src/index.css` (global). `index.css` resets every element with `* { margin: 0; padding: 0 }`, which also removes browser defaults that elements like `<dialog>` depend on. For example, `.confirm-dialog` sets `margin: auto` again so it stays centred. Components use plain class names from `App.css` (`summary`, `add-transaction`, `transactions`, `income-amount`, `expense-amount`, …), so keep those class names when you move markup around.
- Transaction shape: `{ id, description, amount (number), type: "income" | "expense", category, date: "YYYY-MM-DD" }`. `amount` must be a number: `TransactionForm` converts the input with `Number()`, and the totals depend on that.

## Known issues

- The seed entry "Freelance Work" has category `salary` but type `expense`, which looks like a data mistake.

## Lint notes

- `no-unused-vars` ignores names that match `^[A-Z_]`.
- `eslint-plugin-react-refresh` (Vite preset) warns when a component file exports anything besides components.
