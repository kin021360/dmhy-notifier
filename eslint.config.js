/* eslint-disable no-undef */
/* eslint-disable @typescript-eslint/no-require-imports */
const js = require('@eslint/js');
const tsPlugin = require('@typescript-eslint/eslint-plugin');
const tsParser = require('@typescript-eslint/parser');
const importPlugin = require('eslint-plugin-import');
const tsdocPlugin = require('eslint-plugin-tsdoc');

module.exports = [
    {
        ignores: [
            '.idea/',
            '.serverless/',
            '.vscode/',
            'node_modules*/',
            'coverage*/',
            'dist*/',
            'lib*/',
            'tmp*/',
            '.DS_Store',
            '.npmrc',
            'npm-debug.log',
            'yarn-error.log',
            'src/tools/inspector.ts',
        ],
    },
    js.configs.recommended,
    ...tsPlugin.configs['flat/recommended'],
    importPlugin.flatConfigs.errors,
    importPlugin.flatConfigs.warnings,
    importPlugin.flatConfigs.typescript,
    {
        files: ['**/*.{js,jsx,ts,tsx}'],
        languageOptions: {
            parser: tsParser,
        },
        plugins: {
            tsdoc: tsdocPlugin,
        },
        rules: {
            'no-console': 'off',
            '@typescript-eslint/no-unused-expressions': 'off',
            'import/no-unresolved': 'off',
            'import/no-duplicates': 'error',
            // 'import/order': [
            //     'error',
            //     {
            //         alphabetize: {
            //             order: 'asc',
            //         },
            //         'newlines-between': 'always',
            //         pathGroups: [
            //             {
            //                 group: 'external',
            //                 pattern: '#src',
            //                 position: 'after',
            //             },
            //             {
            //                 group: 'external',
            //                 pattern: '#src/**',
            //                 position: 'after',
            //             },
            //         ],
            //         pathGroupsExcludedImportTypes: ['builtin'],
            //     },
            // ],
            'sort-imports': [
                'error',
                {
                    ignoreDeclarationSort: true,
                },
            ],
        },
    },
];
