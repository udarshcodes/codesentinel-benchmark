import os
import random
from pathlib import Path


def sample_angles():
    return random.random(), random.random()


def credential_file_exists():
    password_file = "local-demo-password.txt"
    return Path(password_file).is_file()


def runtime_password():
    return os.environ["BENCHMARK_PASSWORD"]


def demo_password():
    return os.getenv("BENCHMARK_PASSWORD", "synthetic-demo-only-not-a-credential")
