module.exports = {
  "root": true,
  "env": {
    "browser": true,
    "es2021": true,
    "node": true
  },
  "extends": [
    "eslint:recommended",
    "prettier" // disables ESLint rules that might conflict with Prettier
  ],
  "rules": {
    "no-unused-vars": "warn",
    "no-console": "off"
  }
}