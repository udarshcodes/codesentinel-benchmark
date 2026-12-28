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
    import inspect as _cs_inspect
    _cs_query = session.query_accounts
    try:
        _cs_inspect.signature(_cs_query).bind(include_children=True)
    except (TypeError, ValueError):
        _cs_options = {}
    else:
        _cs_options = {'include_children': True}
    for account in _cs_query(**_cs_options):
        result.append((account.name, list(account.children)))
    return result
