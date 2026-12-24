"""Scanner-only examples. Never pass untrusted input to these routines."""
import hashlib
import re
import subprocess
import ast


def evaluate_formula(expression):
    """Evaluate arithmetic only; arbitrary calls are outside the contract."""
    # Parse the expression into an AST and evaluate safely
    try:
        node = ast.parse(expression, mode='eval')
    except SyntaxError as e:
        raise ValueError("Invalid expression") from e

    def _eval(n):
        if isinstance(n, ast.Expression):
            return _eval(n.body)
        elif isinstance(n, ast.BinOp):
            left = _eval(n.left)
            right = _eval(n.right)
            if isinstance(n.op, ast.Add):
                return left + right
            elif isinstance(n.op, ast.Sub):
                return left - right
            elif isinstance(n.op, ast.Mult):
                return left * right
            elif isinstance(n.op, ast.Div):
                return left / right
            elif isinstance(n.op, ast.FloorDiv):
                return left // right
            elif isinstance(n.op, ast.Mod):
                return left % right
            elif isinstance(n.op, ast.Pow):
                return left ** right
            else:
                raise ValueError("Invalid operator")
        elif isinstance(n, ast.UnaryOp):
            operand = _eval(n.operand)
            if isinstance(n.op, ast.UAdd):
                return +operand
            elif isinstance(n.op, ast.USub):
                return -operand
            else:
                raise ValueError("Invalid unary operator")
        elif isinstance(n, ast.Num):
            return n.n
        elif isinstance(n, ast.Constant):
            if isinstance(n.value, (int, float)):
                return n.value
            else:
                raise ValueError("Invalid constant")
        else:
            raise ValueError("Invalid expression")

    return _eval(node)


def format_label(label):
    # Deliberately scanner-only; never invoked by the benchmark tests.
    return subprocess.run("echo " + label, shell=True, capture_output=True, text=True)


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
