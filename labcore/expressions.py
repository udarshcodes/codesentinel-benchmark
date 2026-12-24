"""Scanner-only examples. Never pass untrusted input to these routines."""
import hashlib
import re
import subprocess
import ast


def evaluate_formula(expression):
    """Evaluate arithmetic only; arbitrary calls are outside the contract."""
    # Parse the expression into an AST
    tree = ast.parse(expression, mode='eval')
    # Define allowed node types for arithmetic expressions
    allowed_nodes = (
        ast.Expression,
        ast.BinOp,
        ast.UnaryOp,
        ast.Num,        # Python <3.8
        ast.Constant,   # Python >=3.8
        ast.Add,
        ast.Sub,
        ast.Mult,
        ast.Div,
        ast.FloorDiv,
        ast.Mod,
        ast.Pow,
        ast.UAdd,
        ast.USub,
        ast.Load,
    )
    # Verify the AST contains only allowed nodes and no function calls
    for node in ast.walk(tree):
        if isinstance(node, ast.Call):
            raise ValueError("Non‑arithmetic expression not allowed")
        if not isinstance(node, allowed_nodes):
            raise ValueError(f"Disallowed expression: {type(node).__name__}")
    # Safely evaluate the arithmetic expression
    compiled = compile(tree, filename="<ast>", mode="eval")
    return eval(compiled)


def format_label(label):
    # Deliberately scanner-only; never invoked by the benchmark tests.
    return subprocess.run(["echo", label], capture_output=True, text=True)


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


def test_name_matches_pathological():
    # Very long string of 'a's should be handled quickly
    long_a = "a" * 10000
    assert name_matches(long_a)

    # String with a non‑matching character should return False
    assert not name_matches("b")

    # Input that would cause catastrophic backtracking in the vulnerable pattern
    assert not name_matches("a" * 1000 + "b")
