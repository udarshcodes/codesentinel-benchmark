import requests


def submit_report(payload):
    response = requests.post("https://example.invalid/reports", json=payload)
    response.raise_for_status()
    return response.json()


def read_report():
    response = requests.get("https://example.invalid/reports", timeout=5)
    response.raise_for_status()
    return response.json()
