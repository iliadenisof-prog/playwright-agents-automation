import eslint from '@eslint/js';
import tseslint from 'typescript-eslint';
import playwright from 'eslint-plugin-playwright';
import globals from 'globals';

export default tseslint.config(
    // Базовые настройки
    eslint.configs.recommended,

    // TypeScript настройки
    ...tseslint.configs.recommendedTypeChecked,

    // Общие настройки для всех файлов
    {
        languageOptions: {
            globals: {
                ...globals.node,
                ...globals.browser,
            },
            parserOptions: {
                project: './tsconfig.json',
                tsconfigRootDir: import.meta.dirname,
            },
        },
    },

    // Настройки для TypeScript файлов
    {
        files: ['**/*.ts', '**/*.tsx'],
        rules: {
            // TypeScript specific rules
            '@typescript-eslint/no-explicit-any': 'error',
            '@typescript-eslint/explicit-function-return-type': 'off',
            '@typescript-eslint/explicit-module-boundary-types': 'off',
            '@typescript-eslint/no-unused-vars': [
                'error',
                {
                    argsIgnorePattern: '^_',
                    varsIgnorePattern: '^_',
                }
            ],
            '@typescript-eslint/no-floating-promises': 'error',
            '@typescript-eslint/await-thenable': 'error',

            // General rules
            'no-console': ['warn', { allow: ['warn', 'error', 'info'] }],
            'prefer-const': 'error',
            'no-var': 'error',
        },
    },

    // Настройки для тестовых файлов
    {
        files: ['tests/**/*.ts', '**/*.spec.ts', '**/*.test.ts'],
        ...playwright.configs['flat/recommended'],
        rules: {
            ...playwright.configs['flat/recommended'].rules,
            'playwright/no-wait-for-timeout': 'error',
            'playwright/no-element-handle': 'warn',
            'playwright/no-eval': 'error',
            'playwright/expect-expect': 'warn',
            'playwright/no-conditional-in-test': 'warn',
        },
    },

    // Игнорируемые файлы и папки
    {
        ignores: [
            'node_modules/**',
            'dist/**',
            'test-results/**',
            'playwright-report/**',
            'allure-results/**',
            'allure-report/**',
            'playwright/.auth/**',
            '*.config.js',
        ],
    }
);