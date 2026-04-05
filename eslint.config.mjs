import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import js from '@eslint/js';
import globals from 'globals';
import ts from 'typescript-eslint';
import tailwind from 'eslint-plugin-tailwindcss';

const __dirname = dirname(fileURLToPath(import.meta.url));

export default [
    { languageOptions: { globals: globals.browser } },
    js.configs.recommended,
    ...ts.configs.recommended,
    ...tailwind.configs['flat/recommended'],
    {
        settings: {
            tailwindcss: {
                config: resolve(__dirname, 'src/style.css'),
            },
        },
    },
    {
        ignores: ['node_modules/**', 'dist/**', '*.min.js'],
    },
];
