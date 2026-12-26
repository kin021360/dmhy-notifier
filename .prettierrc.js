module.exports = {
    plugins: ["@trivago/prettier-plugin-sort-imports"],
    printWidth: 120,
    tabWidth: 4,
    trailingComma: 'all',
    singleQuote: true,
    semi: true,
    endOfLine: 'auto',
    importOrder: ['^(?!#src/).*$', '^#src/.*$'],
    importOrderSeparation: true,
    importOrderSortSpecifiers: true,
};
