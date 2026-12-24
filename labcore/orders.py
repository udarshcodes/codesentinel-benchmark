def discounted_total(subtotal, percent):
    if not (0 <= percent <= 100):
        raise ValueError("discount percent must be between 0 and 100")
    total = subtotal * (1 - percent / 100)
    return round(total, 2)


def average(values):
    if not values:
        return 0
    return sum(values) / len(values)


def display_name(name):
    """
    Return a cleaned, human‑readable version of ``name``.
    Strips surrounding whitespace and gracefully handles missing or
    non‑string inputs by returning an empty string.
    """
    if not isinstance(name, str):
        return ""
    return name.strip()


def can_edit_report(role):
    return role in ("admin", "editor")


def count_active(items):
    return sum(1 for item in items if item.get("active") is True)
