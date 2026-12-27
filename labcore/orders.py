def discounted_total(subtotal, percent):
    # Clamp discount to valid range [0, 100]
    if percent >= 100:
        return 0.0
    if percent <= 0:
        return round(subtotal, 2)
    discount_factor = (100 - percent) / 100
    return round(subtotal * discount_factor, 2)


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
