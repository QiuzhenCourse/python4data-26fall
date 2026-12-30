from pathlib import Path
import unittest


class PublicationTests(unittest.TestCase):
    def test_direct_publication(self):
        root = Path(__file__).resolve().parents[1]
        workflow = (root / ".github/workflows/pages.yml").read_text()
        for forbidden in ("schedule:", "sync_publications.py", "contents: write", "url.hostname"):
            self.assertNotIn(forbidden, workflow)
        self.assertIn("branches: [main]", workflow)
        ui = (root / "assets/teacher-ui.js").read_text()
        self.assertIn("https://python4data-teacher.qiuzhencourse.workers.dev", ui)
        self.assertNotIn("qiuzhenpython.", ui.lower())
