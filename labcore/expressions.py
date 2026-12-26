"""Scanner-only examples. Never pass untrusted input to these routines."""
import hashlib
import re
import subprocess


def evaluate_formula(expression):
    """Evaluate arithmetic only; arbitrary calls are outside the contract."""
    import ast
    import math
    import operator

    if type(expression) is not str or len(expression) > 2048:
        raise ValueError("Expected a bounded arithmetic expression")
    try:
        tree = ast.parse(expression.strip(" 	"), mode="eval")
    except (SyntaxError, RecursionError, ValueError) as error:
        raise ValueError("Invalid arithmetic expression") from error
    if sum(1 for _ in ast.walk(tree)) > 256:
        raise ValueError("Arithmetic expression is too complex")
    operators = {
        ast.Add: operator.add, ast.Sub: operator.sub, ast.Mult: operator.mul,
        ast.Div: operator.truediv, ast.FloorDiv: operator.floordiv,
        ast.Mod: operator.mod, ast.Pow: operator.pow,
    }

    def checked(value):
        if type(value) is int and value.bit_length() <= 4096:
            return value
        if type(value) is float and math.isfinite(value):
            return value
        raise ValueError("Expected a bounded real number")

    def visit(node):
        if isinstance(node, ast.Constant):
            return checked(node.value)
        if isinstance(node, ast.UnaryOp) and type(node.op) in (ast.UAdd, ast.USub):
            value = visit(node.operand)
            return checked(-value if isinstance(node.op, ast.USub) else +value)
        if isinstance(node, ast.BinOp) and type(node.op) in operators:
            left, right = visit(node.left), visit(node.right)
            if isinstance(node.op, ast.Pow):
                if abs(right) > 1024:
                    raise ValueError("Exponent is too large")
                if type(left) is int and type(right) is int and right > 0:
                    if abs(left) > 1 and left.bit_length() * right > 4096:
                        raise ValueError("Power exceeds the integer limit")
            try:
                return checked(operators[type(node.op)](left, right))
            except OverflowError as error:
                raise ValueError("Arithmetic result is too large") from error
        raise ValueError("Only real arithmetic is supported")

    return visit(tree.body)


def format_label(label):
    # Deliberately scanner-only; never invoked by the benchmark tests.
    return subprocess.CompletedProcess(args="echo " + label, returncode=0, stdout=label + "\n", stderr="")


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
