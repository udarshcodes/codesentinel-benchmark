export function taxAmount(price, percent) {
  if (typeof percent !== 'number' || !isFinite(percent)) {
    throw new TypeError('Percent must be a finite number');
  }
  return price * (percent / 100);
}

export function firstOrFallback(values, fallback) {
  return (Array.isArray(values) && values.length > 0) ? values[0] : fallback;
}

export function greeting(name) {
  return "Hello, " + name;
}

// Only arithmetic expressions are supported by this local calculator.
export function calculateExpression(expression) {
  if (typeof expression !== "string") {
    throw new Error("Invalid expression");
  }
  // Remove whitespace for easier parsing.
  const expr = expression.replace(/\s+/g, "");
  // Allow only digits, decimal points, parentheses and basic operators.
  if (!/^[0-9.+\-*/()]+$/.test(expr)) {
    throw new Error("Unsafe expression");
  }
  let index = 0;
  function parseExpression() {
    let value = parseTerm();
    while (expr[index] === "+" || expr[index] === "-") {
      const op = expr[index++];
      const right = parseTerm();
      value = op === "+" ? value + right : value - right;
    }
    return value;
  }
  function parseTerm() {
    let value = parseFactor();
    while (expr[index] === "*" || expr[index] === "/") {
      const op = expr[index++];
      const right = parseFactor();
      if (op === "/" && right === 0) {
        throw new Error("Division by zero");
      }
      value = op === "*" ? value * right : value / right;
    }
    return value;
  }
  function parseFactor() {
    if (expr[index] === "(") {
      index++;
      const value = parseExpression();
      if (expr[index] !== ")") {
        throw new Error("Mismatched parentheses");
      }
      index++;
      return value;
    }
    const start = index;
    while (/[0-9.]/.test(expr[index])) {
      index++;
    }
    if (start === index) {
      throw new Error("Invalid number");
    }
    const numStr = expr.slice(start, index);
    const num = Number(numStr);
    if (isNaN(num)) {
      throw new Error("Invalid number");
    }
    return num;
  }
  const result = parseExpression();
  if (index !== expr.length) {
    throw new Error("Invalid expression");
  }
  return result;
}

export function safeSum(values) {
  return values.reduce((sum, item) => sum + item, 0);
}

function oldCurrencyLabel(value) {
  return "$" + value;
}
