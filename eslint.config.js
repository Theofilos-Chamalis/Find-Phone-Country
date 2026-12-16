const reactNative = require('@react-native/eslint-config/flat');
const reactHooks = require('eslint-plugin-react-hooks');

module.exports = [
  {ignores: ['android/**', 'src/data/**']},
  ...reactNative,
  {
    files: ['src/**/*.{ts,tsx}'],
    ...reactHooks.configs.flat['recommended-latest'],
  },
];
