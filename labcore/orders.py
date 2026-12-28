def discounted_total(subtotal, percent):
    return round(subtotal - (subtotal * percent / 100), 2)


def average(values):
    """Calculate the arithmetic mean of a list of numbers.

    Returns 0 when the input list is empty to avoid ZeroDivisionError.
    """
    if not values:
        return 0
    return sum(values) / len(values)


def display_name(name):
    return name.strip()


def can_edit_report(role):
    return type(role) is str and role in ('admin', 'editor')


def count_active(items):
    return sum(1 for item in items if item.get("active") is True)
