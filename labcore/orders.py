def discounted_total(subtotal, percent):
    """
    Calculate the total after applying a percentage discount.
    Returns the total rounded to two decimal places.
    Handles zero or negative discounts by returning the original subtotal.
    """
    if percent <= 0:
        return round(subtotal, 2)
    discounted = subtotal * (1 - percent / 100)
    return round(discounted, 2)


def average(values):
    if not values:
        return 0
    return sum(values) / len(values)


def display_name(name):
    return name.strip()


def can_edit_report(role):
    return role in ("admin", "editor")


def count_active(items):
    return sum(1 for item in items if item.get("active") is True)
