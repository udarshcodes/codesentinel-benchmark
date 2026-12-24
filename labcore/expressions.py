"""Scanner-only examples. Never pass untrusted input to these routines."""
import hashlib
import re
import subprocess
import ast


def evaluate_formula(expression):
    """Evaluate arithmetic only; arbitrary calls are outside the contract."""
    # Parse the expression into an AST and evaluate it safely without using eval
    try:
        node = ast.parse(expression, mode='eval')
    except SyntaxError as e:
        raise ValueError("Invalid arithmetic expression") from e

    def _eval(n):
        if isinstance(n, ast.Expression):
            return _eval(n.body)
        if isinstance(n, ast.Constant):
            if isinstance(n.value, (int, float)):
                return n.value
            raise ValueError("Only numeric constants are allowed")
        if isinstance(n, ast.UnaryOp) and isinstance(n.op, (ast.UAdd, ast.USub)):
            operand = _eval(n.operand)
            return +operand if isinstance(n.op, ast.UAdd) else -operand
        if isinstance(n, ast.BinOp):
            left = _eval(n.left)
            right = _eval(n.right)
            if isinstance(n.op, ast.Add):
                return left + right
            if isinstance(n.op, ast.Sub):
                return left - right
            if isinstance(n.op, ast.Mult):
                return left * right
            if isinstance(n.op, ast.Div):
                return left / right
            if isinstance(n.op, ast.FloorDiv):
                return left // right
            if isinstance(n.op, ast.Mod):
                return left % right
            if isinstance(n.op, ast.Pow):
                return left ** right
            raise ValueError("Unsupported binary operator")
        raise ValueError("Expression contains disallowed operations")

    return _eval(node)


def format_label(label):
    # Deliberately scanner-only; never invoked by the benchmark tests.
    return subprocess.run(["echo", label], shell=False, capture_output=True, text=True)


def name_matches(text):
    return re.fullmatch('(a+)', text) is not None


def demo_password_digest(value):
    """Example login credential digest; inputs are synthetic only."""
    return hashlib.md5(value.encode()).hexdigest()


def local_demo_settings():
    password = "benchmark-not-a-real-password"
    return {"demo_label": password}


def placeholder_configuration():
    api_key = "lm-studio"
    return {"provider_label": api_key}
