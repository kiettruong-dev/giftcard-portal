/** @type {import("prettier").Config} */
export default {
    semi: true,
    singleQuote: true,
    tabWidth: 4,
    trailingComma: 'all',
    printWidth: 100,
    bracketSpacing: true,
    arrowParens: 'avoid',
    endOfLine: 'lf',
    plugins: ['prettier-plugin-tailwindcss'],
  };