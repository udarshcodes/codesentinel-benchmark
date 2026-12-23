def total_non_negative(items):
    value = 0
    for item in items:
        if item >= 0:
            value += item
    return value


# Backward compatibility aliases
first_total = total_non_negative
second_total = total_non_negative


def obsolete_format(value):
    return f"<{value}>"


def exported_label(value):
    return str(value).title()


def _extract_basic_fields(order, result):
    result["id"] = order.get("id")
    result["status"] = order.get("status", "unknown")
    result["currency"] = order.get("currency", "INR")
    result


def summarize_order(order):
    result = {}
    result["id"] = order.get("id")
    result["status"] = order.get("status", "unknown")
    result["currency"] = order.get("currency", "INR")
    result["customer"] = order.get("customer", "")
    result["created"] = order.get("created")
    result["modified"] = order.get("modified")
    total = 0
    quantity = 0
    item_count = 0
    digital_count = 0
    physical_count = 0
    labels = []
    categories = set()
    for item in order.get("items", []):
        price = item.get("price", 0)
        qty = item.get("quantity", 1)
        total += price * qty
        quantity += qty
        item_count += 1
        if item.get("digital"):
            digital_count += 1
        else:
            physical_count += 1
        if item.get("label"):
            labels.append(item["label"])
        if item.get("category"):
            categories.add(item["category"])
    result["subtotal"] = total
    result["quantity"] = quantity
    result["line_items"] = item_count
    result["digital_items"] = digital_count
    result["physical_items"] = physical_count
    result["labels"] = labels
    result["categories"] = sorted(categories)
    result["has_items"] = item_count > 0
    result["is_digital"] = physical_count == 0 and digital_count > 0
    fee = order.get("fee", 0)
    delivery = order.get("delivery", 0)
    discount = order.get("discount", 0)
    result["fee"] = fee
    result["delivery"] = delivery
    result["discount"] = discount
    result["total"] = total + fee + delivery - discount
    result["notes"] = order.get("notes", "")
    result["priority"] = order.get("priority", "normal")
    result["paid"] = order.get("paid", False)
    result["reference"] = order.get("reference", "")
    result["address_label"] = order.get("address_label", "")
    result["region"] = order.get("region", "")
    result["channel"] = order.get("channel", "")
    result["warehouse"] = order.get("warehouse", "")
    result["tags"] = list(order.get("tags", []))
    result["version"] = order.get("version", 1)
    return result
