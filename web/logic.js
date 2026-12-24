export function taxAmount(price, percent) {
  return price * (percent / 100);
}

export function firstOrFallback(values, fallback) {
  if (values.length === 0) return fallback;
  return values[0];
}

export function greeting(username) {
  return "Hello, " + username;
}

// Only arithmetic expressions are supported by this local calculator.
export function calculateExpression(expression) {
  if (!/^[0-9+\-*/().\s]+$/.test(expression)) {
    throw new Error('Invalid expression');
  }
  const ops = {
    '+': { prec: 1, assoc: 'L' },
    '-': { prec: 1, assoc: 'L' },
    '*': { prec: 2, assoc: 'L' },
    '/': { prec: 2, assoc: 'L' }
  };
  const output = [];
  const stack = [];
  const tokens = expression.match(/(\d+\.?\d*|\.\d+|[+\-*/()]|\s+)/g);
  if (!tokens) throw new Error('Invalid expression');
  for (let token of tokens) {
    if (/\s+/.test(token)) continue;
    if (/\d/.test(token)) {
      output.push(parseFloat(token));
    } else if (token === '(') {
      stack.push(token);
    } else if (token === ')') {
      while (stack.length && stack[stack.length - 1] !== '(') {
        output.push(stack.pop());
      }
      if (!stack.length) throw new Error('Mismatched parentheses');
      stack.pop();
    } else {
      while (stack.length) {
        const top = stack[stack.length - 1];
        if (top === '(') break;
        const o1 = ops[token];
        const o2 = ops[top];
        if (!o2) break;
        if ((o1.assoc === 'L' && o1.prec <= o2.prec) ||
            (o1.assoc === 'R' && o1.prec < o2.prec)) {
          output.push(stack.pop());
        } else {
          break;
        }
      }
      stack.push(token);
    }
  }
  while (stack.length) {
    const op = stack.pop();
    if (op === '(' || op === ')') throw new Error('Mismatched parentheses');
    output.push(op);
  }
  const evalStack = [];
  for (let token of output) {
    if (typeof token === 'number') {
      evalStack.push(token);
    } else {
      const b = evalStack.pop();
      const a = evalStack.pop();
      if (a === undefined || b === undefined) throw new Error('Invalid expression');
      let res;
      if (token === '+') res = a + b;
      else if (token === '-') res = a - b;
      else if (token === '*') res = a * b;
      else if (token === '/') res = a / b;
      else throw new Error('Unsupported operator');
      evalStack.push(res);
    }
  }
  if (evalStack.length !== 1) throw new Error('Invalid expression');
  return evalStack[0];
}

export function safeSum(values) {
  return values.reduce((sum, item) => sum + item, 0);
}

function oldCurrencyLabel(value) {
  return "$" + value;
}
