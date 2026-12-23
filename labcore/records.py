import sqlite3


def make_database():
    db = sqlite3.connect(":memory:")
    db.execute("CREATE TABLE contacts (name TEXT, city TEXT)")
    db.executemany("INSERT INTO contacts VALUES (?, ?)", [
        ("Ada", "Agra"), ("O'Neil", "Chennai"), ("Mira", "Delhi")
    ])
    return db


def lookup_city(db, name):
    row = db.execute("SELECT city FROM contacts WHERE name = ?", (name,)).fetchone()
    return row[0] if row else None


def read_label(path):
    with open(path, encoding="utf-8") as handle:
        return handle.read().strip()


def session_report(session):
    result = []
    for account in session.query_accounts().prefetch_related('children'):
        result.append((account.name, list(account.children)))
    return result
