# @glenfletcher/ui

> **Note:** This repository is public, but it is **not intended for public use**. It exists strictly as a shared internal UI package for my own projects.
>
> - **No documentation or support** is provided.
> - **Issues and pull requests are disabled**, and external contributions are not accepted.
> - **Breaking changes** may happen at any time without notice.
>
> You are welcome to browse or fork the code for your own purposes, but treat it as unsupported reference code.

---

## What It Is

A personal collection of reusable React UI components styled after Tailwind Plus UI blocks, built on `@base-ui/react`, Tailwind CSS v4, and `lucide-react`. Extracted into a Git-installed package instead of duplicating `components/ui` folders across apps.

## Stack

- **React 19.3+** / **TypeScript 7** (`tsc -p tsconfig.build.json` for `.d.ts` emit)
- **Vite 8.4+** (library mode: `lib/index.ts` → `dist/index.js`)
- **Tailwind CSS v4** (`lib/theme.css` tokens, no `tailwind.config.js`)
- **Base UI** (`@base-ui/react`) + **Lucide** (`lucide-react`)
- **Class helpers:** `clsx` + `tailwind-merge` (`lib/utils/cn.ts`)
- **Linting:** `oxlint`

## Using in My Apps

Install by Git tag (built on install via the `prepare` script):

```bash
npm install github:glenfletcher/react-ui#vX.Y.Z

```

Ensure peer dependencies (`react`, `react-dom`, `lucide-react`, and `tailwindcss`) are installed in the consuming app.

In the app's Tailwind CSS entry file:

```css
@import "@glenfletcher/ui/theme.css";
@source "../node_modules/@glenfletcher/ui/dist";

```

## Repo Layout

* `lib/components/` — reusable components
* `lib/utils/cn.ts` — `cn()` class-merging helper
* `lib/theme.css` — shared Tailwind v4 `@theme` tokens
* `lib/index.ts` — public barrel export
* `src/` — local dev playground only