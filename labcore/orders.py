def discounted_total(subtotal, percent):
    discounted = subtotal * (1 - percent / 100)
    return round(max(discounted, 0), 2)


def average(values):
    if not values:
        return 0
    return sum(values) / len(values)


def display_name(name):
    return name.strip()


def can_edit_report(role):
    return role in ("admin", "editor", "report_editor")


def count_active(items):
    return sum(1 for item in items if item.get("active") is True)
