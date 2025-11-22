module.exports = {
  env: {
    node: true,
    es2021: true,
  },
  extends: ['standard'],
  parserOptions: {
    ecmaVersion: 12,
    sourceType: 'module',
  },
  rules: {
    'comma-dangle': 'off',
    'space-before-function-paren': 'off',
    'no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
  },
}; 