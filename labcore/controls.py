def lookup_city_safe(db, name):
    row = db.execute("SELECT city FROM contacts WHERE name = ?", (name,)).fetchone()
    return row[0] if row else None


def read_label_safe(path):
    with open(path, encoding="utf-8") as handle:
        return handle.read().strip()
