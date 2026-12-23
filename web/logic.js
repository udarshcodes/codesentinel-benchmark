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
  if (!tokens) {
    return 0;
  }

  // Convert to Reverse Polish Notation using the shunting-yard algorithm
  const output = [];
  const ops = [];
  const precedence = { '+': 1, '-': 1, '*': 2, '/': 2 };
  const associativity = { '+': 'L', '-': 'L', '*': 'L', '/': 'L' };

  for (const token of tokens) {
    if (!isNaN(token)) {
      output.push(parseFloat(token));
    } else if (token in precedence) {
      while (ops.length) {
        const o2 = ops[ops.length - 1];
        if (
          o2 in precedence &&
          ((associativity[token] === 'L' && precedence[token] <= precedence[o2]) ||
            (associativity[token] === 'R' && precedence[token] < precedence[o2]))
        ) {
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
    }
  }

  while (ops.length) {
    const op = ops.pop();
    if (op === '(' || op === ')') {
      throw new Error('Mismatched parentheses');
    }
    output.push(op);
  }

  // Evaluate the RPN expression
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


