import sqlite3
from sqlalchemy.orm import selectinload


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
    try:
        accounts = session.query_accounts().options(selectinload('children'))
    except Exception:
        accounts = session.query_accounts(include_children=True)
    for account in accounts:
        result.append((account.name, list(account.children)))
    return result
