export function taxAmount(price, percent) {
  return Math.round(price * (percent / 100));
}

export function firstOrFallback(values, fallback) {
  return (Array.isArray(values) && values.length > 0) ? values[0] : fallback;
}

export function greeting(name) {
  return "Hello, " + name;
}

// Only arithmetic expressions are supported by this local calculator.
export function calculateExpression(expression) {
  if (typeof expression !== 'string') {
    throw new TypeError('Expression must be a string');
  }
  if (/[^0-9+\-*/().\s]/.test(expression)) {
    throw new Error('Invalid expression');
  }

  // Tokenize the expression
  const tokens = expression.match(/(\d+\.?\d*|\.\d+|[+\-*/()])/g);
  if (!tokens) {
    throw new Error('Invalid expression');
  }

  // Shunting-yard algorithm to convert to Reverse Polish Notation (RPN)
  const outputQueue = [];
  const operatorStack = [];
  const precedence = { '+': 1, '-': 1, '*': 2, '/': 2 };
  const associativity = { '+': 'L', '-': 'L', '*': 'L', '/': 'L' };

  for (const token of tokens) {
    if (!isNaN(token)) {
      outputQueue.push(parseFloat(token));
    } else if (token in precedence) {
      while (operatorStack.length) {
        const top = operatorStack[operatorStack.length - 1];
        if (top in precedence && (
          (associativity[token] === 'L' && precedence[token] <= precedence[top]) ||
          (associativity[token] === 'R' && precedence[token] < precedence[top])
        )) {
          outputQueue.push(operatorStack.pop());
        } else {
          break;
        }
      }
      operatorStack.push(token);
    } else if (token === '(') {
      operatorStack.push(token);
    } else if (token === ')') {
      while (operatorStack.length && operatorStack[operatorStack.length - 1] !== '(') {
        outputQueue.push(operatorStack.pop());
      }
      if (!operatorStack.length) {
        throw new Error('Mismatched parentheses');
      }
      operatorStack.pop(); // Remove '('
    }
  }

  while (operatorStack.length) {
    const op = operatorStack.pop();
    if (op === '(' || op === ')') {
      throw new Error('Mismatched parentheses');
    }
    outputQueue.push(op);
  }

  // Evaluate the RPN expression
  const evalStack = [];
  for (const token of outputQueue) {
    if (typeof token === 'number') {
      evalStack.push(token);
    } else {
      const b = evalStack.pop();
      const a = evalStack.pop();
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
      evalStack.push(result);
    }
  }

  if (evalStack.length !== 1) {
    throw new Error('Invalid expression');
  }
  return evalStack[0];
}

export function safeSum(values) {
  return values.reduce((sum, item) => sum + item, 0);
}

function oldCurrencyLabel(value) {
  return "$" + value;
}
