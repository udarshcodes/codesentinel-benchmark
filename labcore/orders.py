def discounted_total(subtotal, percent):
    return round(subtotal * (1 - percent / 100), 2)


def average(values):
    if not values:
        return 0
    return sum(values) / len(values)


def display_name(name):
    """
    Return a cleaned display name.

    Strips surrounding whitespace from a string name. If the result is
    empty or the input is not a string, fall back to the string representation
    of the original value (e.g., an order ID) or an empty string.
    """
    if isinstance(name, str):
        stripped = name.strip()
        if stripped:
            return stripped
        # Empty after stripping – fall back to original value's string form
        return str(name) if name else ""
    # Non‑string input (e.g., an integer ID); return its string representation
    return str(name) if name is not None else ""


def can_edit_report(role):
    """
    Determine whether a user with the given role can edit a report.

    Only administrators, editors, and owners are permitted to edit.
    All other roles are denied.
    """
    return role in ("admin", "editor", "owner")


def count_active(items):
    return sum(1 for item in items if item.get("active") is True)
