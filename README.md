# Vite + TypeScript + Tailwind CSS

A starter template for building web apps with Vite, TypeScript, and Tailwind CSS v4.

## Stack

- [Vite](https://vite.dev/) v8 -- build tool and dev server
- [TypeScript](https://www.typescriptlang.org/) v5.9 -- strict mode enabled
- [Tailwind CSS](https://tailwindcss.com/) v4 -- utility-first CSS via `@tailwindcss/vite` plugin
    - [`@tailwindcss/forms`](https://github.com/tailwindlabs/tailwindcss-forms) -- form element reset
    - [`@tailwindcss/typography`](https://github.com/tailwindlabs/tailwindcss-typography) -- prose styling
    - [`tailwind-animations`](https://github.com/Wombosvideo/tailwind-animations) -- animation utilities
- [PostCSS](https://postcss.org/) -- with `autoprefixer` and `postcss-preset-env`
- [`@vitejs/plugin-legacy`](https://github.com/vitejs/vite/tree/main/packages/plugin-legacy) -- legacy browser support
- [ESLint](https://eslint.org/) v10 -- with `typescript-eslint` and `eslint-plugin-tailwindcss`
- [Prettier](https://prettier.io/) -- with `prettier-plugin-tailwindcss` for class sorting (supports `clsx`)

## Getting Started

```bash
npm install
npm run dev
```

## Scripts

| Command           | Description                         |
| ----------------- | ----------------------------------- |
| `npm run dev`     | Start dev server with HMR           |
| `npm run build`   | Type-check and build for production |
| `npm run preview` | Preview production build locally    |
| `npm run lint`    | Lint with ESLint                    |
| `npm run format`  | Format with Prettier                |

## Project Structure

```
├── public/              # Static assets (favicon, icons)
├── src/
│   ├── assets/          # Images and SVGs processed by Vite
│   ├── main.ts          # App entry point
│   ├── counter.ts       # Example counter module
│   └── style.css        # Tailwind CSS entry with plugins
├── index.html           # HTML entry point
├── vite.config.ts       # Vite + Tailwind + Legacy plugin config
├── postcss.config.mjs   # PostCSS configuration
├── tsconfig.json        # TypeScript configuration
└── eslint.config.mjs    # ESLint flat config
```
