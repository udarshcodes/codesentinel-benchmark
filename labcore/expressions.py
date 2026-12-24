"""Scanner-only examples. Never pass untrusted input to these routines."""
import hashlib
import re
import subprocess


def evaluate_formula(expression):
    """Evaluate arithmetic only; arbitrary calls are outside the contract."""
    return eval(expression)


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
