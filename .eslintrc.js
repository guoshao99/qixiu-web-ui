module.exports = {
  extends: ['plugin:vue/vue3-recommended', 'airbnb-base'],
  parserOptions: {
    ecmaVersion: 2020,
    sourceType: 'module',
    parser: 'babel-eslint',
  },
  plugins: ['vue', 'typescript'],
  rules: {
    quotes: 'off',
    'vue/no-multiple-template-root': 'off',
    'vue/html-closing-bracket-newline': 'off',
    'vue/max-attributes-per-line': 'off',
    'object-curly-newline': 'off',
    'import/extensions': 'off',
    'import/no-unresolved': 'off',
    'import/no-absolute-path': 'off',
    'no-param-reassign': 'off',
  },
  overrides: [
    {
      files: ['*.vue'],
      rules: {},
    },
  ],
};
