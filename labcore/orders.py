def discounted_total(subtotal, percent):
    # Ensure numeric types; if not, raise to surface errors early
    if not isinstance(subtotal, (int, float)):
        raise TypeError("subtotal must be a numeric type")
    if not isinstance(percent, (int, float)):
        raise TypeError("percent must be a numeric type")
    # Clamp percent to [0, 100] to avoid nonsensical discounts
    if percent < 0:
        percent = 0
    elif percent > 100:
        percent = 100
    discount_amount = subtotal * (percent / 100)
    return round(subtotal - discount_amount, 2)


def average(values):
    if not values:
        return 0
    return sum(values) / len(values)


def display_name(name):
    return name.strip()


def can_edit_report(role):
    return type(role) is str and role in ('admin', 'editor')


def count_active(items):
    return sum(1 for item in items if item.get("active") is True)
