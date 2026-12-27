def discounted_total(subtotal, percent):
    discount = subtotal * (percent / 100.0)
    return round(subtotal - discount, 2)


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
