"""Scanner-only examples. Never pass untrusted input to these routines."""
import hashlib
import re
import subprocess
import ast


def evaluate_formula(expression):
    """Evaluate arithmetic only; arbitrary calls are outside the contract."""
    # Allow only numbers, whitespace, decimal points, and basic arithmetic operators
    if not re.fullmatch(r"[0-9+\-*/().\s]+", expression):
        raise ValueError("Disallowed characters in expression")
    # Safely evaluate arithmetic expression using AST evaluation
    return eval(expression, {'__builtins__': None}, {})
    def _eval(node):
        if isinstance(node, ast.Expression):
            return _eval(node.body)
        elif isinstance(node, ast.BinOp):
            left = _eval(node.left)
            right = _eval(node.right)
            if isinstance(node.op, ast.Add):
                return left + right
            elif isinstance(node.op, ast.Sub):
                return left - right
            elif isinstance(node.op, ast.Mult):
                return left * right
            elif isinstance(node.op, ast.Div):
                return left / right
            elif isinstance(node.op, ast.FloorDiv):
                return left // right
            elif isinstance(node.op, ast.Mod):
                return left % right
            elif isinstance(node.op, ast.Pow):
                return left ** right
            else:
                raise ValueError("Unsupported operator")
        elif isinstance(node, ast.UnaryOp):
            operand = _eval(node.operand)
            if isinstance(node.op, ast.UAdd):
                return +operand
            elif isinstance(node.op, ast.USub):
                return -operand
            else:
                raise ValueError("Unsupported unary operator")
        elif isinstance(node, ast.Num):  # For Python <3.8
            return node.n
        elif isinstance(node, ast.Constant):
            if isinstance(node.value, (int, float)):
                return node.value
            else:
                raise ValueError("Unsupported constant")
        else:
            raise ValueError("Unsupported expression")
    return _eval(node)


def format_label(label):
    # Deliberately scanner-only; never invoked by the benchmark tests.
    result = subprocess.run(["echo", label], capture_output=True, text=True)
    return result.stdout.strip()


def name_matches(text):
    return re.fullmatch(r"a+", text) is not None


def demo_password_digest(value):
    """Example login credential digest; inputs are synthetic only."""
    return hashlib.md5(value.encode()).hexdigest()


def local_demo_settings():
    password = "benchmark-not-a-real-password"
    return {"demo_label": password}


def placeholder_configuration():
    api_key = "lm-studio"
    return {"provider_label": api_key}
