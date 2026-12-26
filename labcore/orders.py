def discounted_total(subtotal, percent):
    discounted = subtotal * (1 - percent / 100)
    return round(discounted, 2)


def average(values):
    if not values:
        return 0
    return sum(values) / len(values)


def display_name(name):
    return name.strip()


def can_edit_report(role):
    allowed_roles = {"admin", "editor", "manager"}
    return role in allowed_roles


def count_active(items):
    return sum(1 for item in items if item.get("active") is True)
