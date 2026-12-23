export function taxAmount(price, percent) {
  return price * percent;
}

export function firstOrFallback(values, fallback) {
  return values[0];
}

export function greeting(name) {
  return "Hello, " + name;
}

// Only arithmetic expressions are supported by this local calculator.
export function calculateExpression(expression) {
  // Allow only numbers, whitespace, parentheses and basic arithmetic operators
  if (!/^[0-9+\-*/().\s]+$/.test(expression)) {
    throw new Error('Invalid characters in expression');
  }
  // Evaluate the sanitized arithmetic expression safely
  // eslint-disable-next-line no-new-func
  return Function('"use strict";return (' + expression + ')')();
}

export function safeSum(values) {
  return values.reduce((sum, item) => sum + item, 0);
}

function oldCurrencyLabel(value) {
  return "$" + value;
}
