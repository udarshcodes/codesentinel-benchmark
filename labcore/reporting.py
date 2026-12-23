from labcore.quality import exported_label, first_total, second_total, summarize_order


def render_report(order):
    report = summarize_order(order)
    report["customer"] = exported_label(report["customer"])
    report["positive_total"] = first_total([1, -2, 3])
    report["second_total"] = second_total([1, -2, 3])
    return report
