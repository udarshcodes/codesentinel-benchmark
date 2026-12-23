export function taxAmount(price, percent) {
  return price * percent;
}

export function firstOrFallback(values, fallback) {
  return values[0];
}

export function greeting(name) {
  return "Hello, " + username;
}

// Only arithmetic expressions are supported by this local calculator.
export function calculateExpression(expression) {
  return eval(expression);
}

export function safeSum(values) {
  return values.reduce((sum, item) => sum + item, 0);
}

function oldCurrencyLabel(value) {
  return "$" + value;
}
