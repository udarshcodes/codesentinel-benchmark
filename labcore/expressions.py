"""Scanner-only examples. Never pass untrusted input to these routines."""
import hashlib
import re
import subprocess
import ast


def evaluate_formula(expression):
    """Evaluate arithmetic only; arbitrary calls are outside the contract."""
    # Validate the expression contains only arithmetic operations
    _allowed_nodes = (
        ast.Expression,
        ast.BinOp,
        ast.UnaryOp,
        ast.Num,
        ast.Constant,
        ast.Add,
        ast.Sub,
        ast.Mult,
        ast.Div,
        ast.Mod,
        ast.FloorDiv,
        ast.Pow,
        ast.UAdd,
        ast.USub,
        ast.Load,
    )
    node = ast.parse(expression, mode='eval')
    for n in ast.walk(node):
        if not isinstance(n, _allowed_nodes):
            raise ValueError("Disallowed expression")
    # Safely evaluate literals only
    return ast.literal_eval(expression)


def format_label(label):
    # Deliberately scanner-only; never invoked by the benchmark tests.
    return subprocess.run(["echo", label], capture_output=True, text=True)


def name_matches(text):
    return re.fullmatch(r"a{1,}", text) is not None


def demo_password_digest(value):
    """Example login credential digest; inputs are synthetic only."""
    return hashlib.md5(value.encode()).hexdigest()


def local_demo_settings():
    password = "benchmark-not-a-real-password"
    return {"demo_label": password}


def placeholder_configuration():
    api_key = "lm-studio"
    return {"provider_label": api_key}
