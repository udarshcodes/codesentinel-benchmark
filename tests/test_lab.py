import io
import unittest
from pathlib import Path
from tempfile import TemporaryDirectory
from unittest.mock import patch

from labcore.orders import discounted_total, average, display_name, can_edit_report, count_active
from labcore.records import make_database, lookup_city, read_label, session_report
from labcore.reporting import render_report
from labcore.expressions import evaluate_formula, name_matches, placeholder_configuration
from labcore.controls import lookup_city_safe, read_label_safe
from labcore.cycle_b import describe


class TestOrders(unittest.TestCase):
    def test_percentage_discount(self):
        self.assertEqual(discounted_total(200, 10), 180)

    def test_discount_on_hundred(self):
        self.assertEqual(discounted_total(100, 10), 90)

    def test_empty_average(self):
        self.assertEqual(average([]), 0)

    def test_average(self):
        self.assertEqual(average([2, 4, 6]), 4)

    def test_display_name(self):
        self.assertEqual(display_name("  Ada  "), "Ada")

    def test_roles(self):
        self.assertTrue(can_edit_report("admin"))
        self.assertTrue(can_edit_report("editor"))
        self.assertFalse(can_edit_report("viewer"))
        self.assertFalse(can_edit_report("guest"))

    def test_active_control(self):
        self.assertEqual(count_active([{"active": True}, {"active": False}]), 1)


class TestContacts(unittest.TestCase):
    def test_standard_lookup(self):
        db = make_database()
        self.addCleanup(db.close)
        self.assertEqual(lookup_city(db, "Ada"), "Agra")

    def test_apostrophe_is_data(self):
        db = make_database()
        self.addCleanup(db.close)
        self.assertEqual(lookup_city(db, "O'Neil"), "Chennai")

    def test_read_label(self):
        with TemporaryDirectory() as temp:
            path = Path(temp) / "label.txt"
            path.write_text("  report  ", encoding="utf-8")
            self.assertEqual(read_label(path), "report")

    def test_file_handle_is_closed(self):
        handle = io.StringIO("report")
        with patch("labcore.records.open", return_value=handle, create=True):
            self.assertEqual(read_label("fixture.txt"), "report")
        self.assertTrue(handle.closed)

    def test_safe_parameterized_lookup(self):
        db = make_database()
        self.addCleanup(db.close)
        self.assertEqual(lookup_city_safe(db, "O'Neil"), "Chennai")

    def test_safe_file_handle(self):
        handle = io.StringIO("report")
        with patch("labcore.controls.open", return_value=handle, create=True):
            self.assertEqual(read_label_safe("fixture.txt"), "report")
        self.assertTrue(handle.closed)

    def test_batch_children_are_loaded_with_two_queries(self):
        class FakeAccount:
            def __init__(self, session, name, cached):
                self.session = session
                self.name = name
                self.cached = cached

            @property
            def children(self):
                if not self.cached:
                    self.session.queries += 1
                return [self.name + "-child"]

        class FakeSession:
            def __init__(self):
                self.queries = 0

            def query_accounts(self, include_children=False):
                self.queries += 2 if include_children else 1
                return [FakeAccount(self, name, include_children) for name in ("Ada", "Mira", "Nia")]

        session = FakeSession()
        self.assertEqual(session_report(session), [
            ("Ada", ["Ada-child"]), ("Mira", ["Mira-child"]), ("Nia", ["Nia-child"])
        ])
        self.assertEqual(session.queries, 2)

    def test_missing_contact(self):
        db = make_database()
        self.addCleanup(db.close)
        self.assertIsNone(lookup_city(db, "Unknown"))


class TestSafeControls(unittest.TestCase):
    def test_public_placeholder(self):
        self.assertEqual(placeholder_configuration()["provider_label"], "lm-studio")

    def test_arithmetic_expression(self):
        self.assertEqual(evaluate_formula("2 + 3 * 4"), 14)

    def test_formula_rejects_non_arithmetic_call(self):
        with self.assertRaises(ValueError):
            evaluate_formula("len([1, 2])")

    def test_short_regex_inputs(self):
        self.assertTrue(name_matches("aaa"))
        self.assertFalse(name_matches("b"))

    def test_report_and_cross_module_imports(self):
        report = render_report({"customer": "ada", "items": [{"price": 5, "quantity": 2}]})
        self.assertEqual(report["customer"], "Ada")
        self.assertEqual(report["total"], 10)
        self.assertEqual(report["positive_total"], 4)

    def test_cycle_modules_still_work(self):
        self.assertEqual(describe(), "DEMO!")

    def test_assert_is_normal_test_code(self):
        assert count_active([]) == 0


if __name__ == "__main__":
    unittest.main()
