export default [{
  files: ["**/*.js"],
  languageOptions: {
    ecmaVersion: "latest",
    sourceType: "module",
    globals: { console: "readonly", setInterval: "readonly", clearInterval: "readonly", document: "readonly" }
  },
  rules: {
    "no-undef": "error",
    "no-unused-vars": ["warn", { args: "none" }],
    "no-eval": "error"
  }
}];
