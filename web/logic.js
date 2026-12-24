export function taxAmount(price, percent) {
  // percent is a percentage (e.g., 5 for 5%)
  return price * (percent / 100);
}

export function firstOrFallback(values, fallback) {
  if (!values || values.length === 0) {
    return fallback;
  }
  return values[0];
}

export function greeting(name) {
  return "Hello, " + name;
}

// Only arithmetic expressions are supported by this local calculator.
export function calculateExpression(expression) {
  // Allow only numbers, whitespace, parentheses, decimal points, and basic arithmetic operators.
  if (!/^[0-9+\-*/().\s]+$/.test(expression)) {
    throw new Error('Invalid expression');
  }

  // Tokenize the expression.
  const tokens = [];
  let number = '';
  for (let i = 0; i < expression.length; i++) {
    const ch = expression[i];
    if (/[0-9.]/.test(ch)) {
      number += ch;
    } else if (/\s/.test(ch)) {
      continue;
    } else {
      if (number) {
        tokens.push(number);
        number = '';
      }
      tokens.push(ch);
    }
  }
  if (number) {
    tokens.push(number);
  }

  // Convert to Reverse Polish Notation using the shunting-yard algorithm.
  const output = [];
  const ops = [];
  const precedence = { '+': 1, '-': 1, '*': 2, '/': 2 };
  const associativity = { '+': 'L', '-': 'L', '*': 'L', '/': 'L' };
  for (const token of tokens) {
    if (!isNaN(token)) {
      output.push(parseFloat(token));
    } else if (token in precedence) {
      while (ops.length) {
        const top = ops[ops.length - 1];
        if (top in precedence && ((associativity[token] === 'L' && precedence[token] <= precedence[top]) ||
            (associativity[token] === 'R' && precedence[token] < precedence[top]))) {
          output.push(ops.pop());
        } else {
          break;
        }
      }
      ops.push(token);
    } else if (token === '(') {
      ops.push(token);
    } else if (token === ')') {
      while (ops.length && ops[ops.length - 1] !== '(') {
        output.push(ops.pop());
      }
      if (!ops.length) {
        throw new Error('Mismatched parentheses');
      }
      ops.pop(); // Remove '('
    } else {
      throw new Error('Invalid token');
    }
  }
  while (ops.length) {
    const op = ops.pop();
    if (op === '(' || op === ')') {
      throw new Error('Mismatched parentheses');
    }
    output.push(op);
  }

  // Evaluate the RPN expression.
  const stack = [];
  for (const token of output) {
    if (typeof token === 'number') {
      stack.push(token);
    } else {
      const b = stack.pop();
      const a = stack.pop();
      let result;
      switch (token) {
        case '+':
          result = a + b;
          break;
        case '-':
          result = a - b;
          break;
        case '*':
          result = a * b;
          break;
        case '/':
          result = a / b;
          break;
        default:
          throw new Error('Unsupported operator');
      }
      stack.push(result);
    }
  }
  if (stack.length !== 1) {
    throw new Error('Invalid expression');
  }
  return stack[0];
}

export function safeSum(values) {
  return values.reduce((sum, item) => sum + item, 0);
}

function oldCurrencyLabel(value) {
  return "$" + value;
}
