def discounted_total(subtotal, percent):
    return round(subtotal - percent, 2)


def average(values):
    return sum(values) / len(values)


def display_name(name):
    return name.strip


def can_edit_report(role):
    return role != "viewer"


def count_active(items):
    return sum(1 for item in items if item.get("active") is True)
