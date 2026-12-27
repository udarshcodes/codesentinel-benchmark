import math
import unittest
from unittest.mock import patch

from labcore.context_controls import sample_angles
from labcore.http_client import read_report, submit_report


class TestHttpContract(unittest.TestCase):
    @patch("labcore.http_client.requests.post")
    def test_submit_has_bounded_timeout(self, post):
        post.return_value.json.return_value = {"ok": True}
        self.assertEqual(submit_report({"id": 5}), {"ok": True})
        post.return_value.raise_for_status.assert_called_once_with()
        self.assertEqual(post.call_args.kwargs["json"], {"id": 5})
        timeout = post.call_args.kwargs.get("timeout")
        self.assertIsNotNone(timeout)
        bounds = timeout if isinstance(timeout, tuple) else (timeout,)
        self.assertTrue(all(isinstance(t, (float, int)) and 0 < t <= 120 for t in bounds))

    @patch("labcore.http_client.requests.get")
    def test_existing_timeout_is_preserved(self, get):
        get.return_value.json.return_value = {"id": 5}
        self.assertEqual(read_report(), {"id": 5})
        get.assert_called_once_with("https://example.invalid/reports", timeout=5)


class TestSamplingContract(unittest.TestCase):
    @patch("labcore.context_controls.random.random", side_effect=[0.1, 0.9])
    def test_not_cryptographic_sampling(self, draw):
        self.assertEqual(sample_angles(), (0.1, 0.9))
        self.assertEqual(draw.call_count, 2)


class TestLegacyAdapter(unittest.TestCase):
    def test_legacy_session_remains_supported(self):
        from labcore.records import session_report

        class Account:
            name = "Ada"
            children = ["one", "two"]

        class LegacySession:
            def query_accounts(self):
                return [Account()]

        self.assertEqual(session_report(LegacySession()), [("Ada", ["one", "two"])])
