export function taxAmount(price, percent) {
  return price * (percent / 100);
}

export function firstOrFallback(values, fallback) {
  if (!Array.isArray(values) || values.length === 0 || values[0] === undefined) {
    return fallback;
  }
  return values[0];
}

export function greeting(name) {
  return "Hello, " + name;
}

// Only arithmetic expressions are supported by this local calculator.
export function calculateExpression(expression) {
  if (typeof expression !== "string" || expression.length > 2048) {
    throw new SyntaxError("Expected a bounded arithmetic expression");
  }
  const tokens = [];
  const tokenPattern = /\s+|(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?|\*\*|\+\+|--|[()+\-*/%]/y;
  let position = 0;
  while (position < expression.length) {
    tokenPattern.lastIndex = position;
    const match = tokenPattern.exec(expression);
    if (!match) throw new SyntaxError("Invalid arithmetic token");
    position = tokenPattern.lastIndex;
    if (match[0].trim()) tokens.push(match[0]);
  }
  position = 0;
  function take(token) {
    if (tokens[position] !== token) return false;
    position++;
    return true;
  }
  function primary() {
    if (take("(")) {
      const value = sum();
      if (!take(")")) throw new SyntaxError("Expected closing parenthesis");
      return value;
    }
    const token = tokens[position++];
    if (!token || !/^(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(token)) {
      throw new SyntaxError("Expected number");
    }
    return Number(token);
  }
  function power() {
    const value = primary();
    return take("**") ? value ** unary() : value;
  }
  function signed() {
    if (take("+")) return +signed();
    if (take("-")) return -signed();
    const value = primary();
    if (tokens[position] === "**") throw new SyntaxError("Parenthesize unary exponent base");
    return value;
  }
  function unary() {
    if (take("+")) return +signed();
    if (take("-")) return -signed();
    return power();
  }
  function product() {
    let value = unary();
    while (true) {
      if (take("*")) value *= unary();
      else if (take("/")) value /= unary();
      else if (take("%")) value %= unary();
      else return value;
    }
  }
  function sum() {
    let value = product();
    while (true) {
      if (take("+")) value += product();
      else if (take("-")) value -= product();
      else return value;
    }
  }
  const value = sum();
  if (position !== tokens.length) throw new SyntaxError("Unexpected arithmetic token");
  return value;
}

export function safeSum(values) {
  return values.reduce((sum, item) => sum + item, 0);
}

function oldCurrencyLabel(value) {
  return "$" + value;
}
