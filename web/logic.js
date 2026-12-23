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
  // Allow only numbers, parentheses, whitespace and basic arithmetic operators
  if (!/^[0-9+\-*/().\s]+$/.test(expression)) {
    throw new Error('Invalid characters in expression');
  }
  // Tokenize the expression
  const tokens = expression.match(/(\d+\.?\d*|\.\d+|[+\-*/()])/g);
  const values = [];
  const ops = [];

  const precedence = { '+': 1, '-': 1, '*': 2, '/': 2 };

  const applyOp = () => {
    const op = ops.pop();
    const b = values.pop();
    const a = values.pop();
    switch (op) {
      case '+':
        values.push(a + b);
        break;
      case '-':
        values.push(a - b);
        break;
      case '*':
        values.push(a * b);
        break;
      case '/':
        values.push(a / b);
        break;
    }
  };

  for (let token of tokens) {
    if (/\d/.test(token)) {
      values.push(parseFloat(token));
    } else if (token === '(') {
      ops.push(token);
    } else if (token === ')') {
      while (ops.length && ops[ops.length - 1] !== '(') {
        applyOp();
      }
      ops.pop(); // Remove '('
    } else {
      // token is an operator
      while (
        ops.length &&
        ops[ops.length - 1] !== '(' &&
        precedence[ops[ops.length - 1]] >= precedence[token]
      ) {
        applyOp();
      }
      ops.push(token);
    }
  }

  while (ops.length) {
    applyOp();
  }

  return values.pop();
}

export function safeSum(values) {
  return values.reduce((sum, item) => sum + item, 0);
}

function oldCurrencyLabel(value) {
  return "$" + value;
}
