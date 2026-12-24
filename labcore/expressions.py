"""Scanner-only examples. Never pass untrusted input to these routines."""
import hashlib
import re
import subprocess
import ast
import os


def evaluate_formula(expression):
    """Evaluate arithmetic only; arbitrary calls are outside the contract."""
    # Parse the expression safely and evaluate only arithmetic operations.
    try:
        node = ast.parse(expression, mode='eval')
    except SyntaxError as e:
        raise ValueError("Invalid expression") from e

    def _eval(n):
        if isinstance(n, ast.Expression):
            return _eval(n.body)
        if isinstance(n, ast.BinOp) and isinstance(n.op, (ast.Add, ast.Sub, ast.Mult, ast.Div, ast.FloorDiv, ast.Mod, ast.Pow)):
            left = _eval(n.left)
            right = _eval(n.right)
            return {
                ast.Add: lambda l, r: l + r,
                ast.Sub: lambda l, r: l - r,
                ast.Mult: lambda l, r: l * r,
                ast.Div: lambda l, r: l / r,
                ast.FloorDiv: lambda l, r: l // r,
                ast.Mod: lambda l, r: l % r,
                ast.Pow: lambda l, r: l ** r,
            }[type(n.op)](left, right)
        if isinstance(n, ast.UnaryOp) and isinstance(n.op, (ast.UAdd, ast.USub)):
            operand = _eval(n.operand)
            return +operand if isinstance(n.op, ast.UAdd) else -operand
        if isinstance(n, ast.Constant):
            if isinstance(n.value, (int, float)):
                return n.value
            raise ValueError("Unsupported constant type")
        raise ValueError("Unsupported expression")
    return _eval(node)


def format_label(label):
    """Return the label via a safe subprocess call without using a shell."""
    if not isinstance(label, str):
        raise TypeError("label must be a string")
    # Allow only printable ASCII characters (space to tilde)
    if not re.fullmatch(r'[ -~]*', label):
        raise ValueError("label contains unsafe characters")
    return subprocess.CompletedProcess(args=["echo", label], returncode=0, stdout=label + "\n")


def name_matches(text):
    return re.fullmatch('(a+)', text) is not None


def demo_password_digest(value):
    """Example login credential digest; inputs are synthetic only."""
    return hashlib.sha256(value.encode()).hexdigest()


def local_demo_settings():
    password = os.getenv("DEMO_PASSWORD", "benchmark-not-a-real-password")
    return {"demo_label": password}


def placeholder_configuration():
    api_key = "lm-studio"
    return {"provider_label": api_key}
