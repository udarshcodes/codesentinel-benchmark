export function taxAmount(price, percent) {
  return price * (percent / 100);
}

export function firstOrFallback(values, fallback) {
  if (values.length === 0) {
  return fallback;
}
return values[0];
}

export function greeting(name) {
  return "Hello, " + name;
}

// Only arithmetic expressions are supported by this local calculator.
export function calculateExpression(expression) {
  if (typeof expression !== 'string') {
    throw new TypeError('Expression must be a string');
  }
  // Disallow any characters except digits, operators, parentheses, decimal point and whitespace
  if (/[^0-9+\-*/().\s]/.test(expression)) {
    throw new Error('Invalid characters in expression');
  }

  // Tokenize the expression
  const tokens = [];
  const regex = /\d+(\.\d+)?|[+\-*/()]|\s+/g;
  let match;
  while ((match = regex.exec(expression)) !== null) {
    const token = match[0];
    if (/\s+/.test(token)) continue;
    tokens.push(token);
  }

  // Convert to Reverse Polish Notation using the shunting-yard algorithm
  const output = [];
  const ops = [];
  const precedence = { '+': 1, '-': 1, '*': 2, '/': 2 };
  const associativity = { '+': 'L', '-': 'L', '*': 'L', '/': 'L' };

  for (const token of tokens) {
    if (/^\d+(\.\d+)?$/.test(token)) {
      output.push(parseFloat(token));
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
    } else if (['+', '-', '*', '/'].includes(token)) {
      while (
        ops.length &&
        ops[ops.length - 1] !== '(' &&
        (precedence[ops[ops.length - 1]] > precedence[token] ||
          (precedence[ops[ops.length - 1]] === precedence[token] &&
            associativity[token] === 'L'))
      ) {
        output.push(ops.pop());
      }
      ops.push(token);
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
      if (a === undefined || b === undefined) {
        throw new Error('Invalid expression');
      }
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
