export function taxAmount(price, percent) {
  return price * (percent / 100);
}

export function firstOrFallback(values, fallback) {
  return values.length === 0 ? fallback : values[0];
}

export function greeting(name) {
  return "Hello, " + name;
}

// Only arithmetic expressions are supported by this local calculator.
export function calculateExpression(expression) {
  // Validate allowed characters (digits, operators, parentheses, decimal point, whitespace)
  if (!/^[0-9+\-*/().\s]+$/.test(expression)) {
    throw new Error('Invalid expression');
  }
  // Tokenize the expression
  const tokens = expression.match(/(\d+\.?\d*|\.\d+|[+\-*/()])/g);
  if (!tokens) {
    throw new Error('Invalid expression');
  }
  const precedence = { '+': 1, '-': 1, '*': 2, '/': 2 };
  const applyOp = (ops, values) => {
    const op = ops.pop();
    const b = values.pop();
    const a = values.pop();
    let result;
    switch (op) {
      case '+': result = a + b; break;
      case '-': result = a - b; break;
      case '*': result = a * b; break;
      case '/': result = a / b; break;
      default: throw new Error('Unsupported operator');
    }
    values.push(result);
  };
  const ops = [];
  const values = [];
  for (let token of tokens) {
    if (!isNaN(token)) {
      values.push(parseFloat(token));
    } else if (token === '(') {
      ops.push(token);
    } else if (token === ')') {
      while (ops.length && ops[ops.length - 1] !== '(') {
        applyOp(ops, values);
      }
      ops.pop(); // remove '('
    } else {
      while (
        ops.length &&
        ops[ops.length - 1] !== '(' &&
        precedence[ops[ops.length - 1]] >= precedence[token]
      ) {
        applyOp(ops, values);
      }
      ops.push(token);
    }
  }
  while (ops.length) {
    applyOp(ops, values);
  }
  return values.pop();
}

export function safeSum(values) {
  return values.reduce((sum, item) => sum + item, 0);
}

function oldCurrencyLabel(value) {
  return "$" + value;
}
