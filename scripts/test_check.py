"""Run with: uv run --no-project --python 3.12 python -m unittest discover scripts"""

import shutil
import tempfile
import unittest
from pathlib import Path

from check import ROOT, course_steps, inspect, is_passed

NOTE = (
    "## What I agreed to build\na\n## Assumptions I corrected\nb\n"
    "## How I know it works\nc\n## What I still do not understand\nd\n"
    "## Rule or check I added, or why none\ne\n"
)
SHOW = (
    "## Recording\na\n## One decision I made, and why\nb\n"
    "## What I could not explain\nc\n## Result\n{}\n"
)


class CheckTest(unittest.TestCase):
    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.root = Path(folder.name)
        shutil.copytree(ROOT / "levels", self.root / "levels")
        (self.root / "progress").mkdir()
        for name in ("TEMPLATE.md", "SHOW-TEMPLATE.md"):
            shutil.copy(ROOT / "progress" / name, self.root / "progress" / name)

    def write(self, name, text):
        (self.root / "progress" / name).write_text(text, encoding="utf-8")

    def finish_level_1(self, result):
        for name in ("0-1.md", "0-2.md", "1-1.md", "1-2.md", "1-3.md"):
            self.write(name, NOTE)
        self.write("show-1.md", SHOW.format(result))

    def test_a_new_learner_starts_at_the_first_ticket(self):
        current, problems = inspect(self.root)
        self.assertIn("Ticket 0.1", current)
        self.assertEqual(problems, [])

    def test_an_unfinished_note_is_the_current_step_and_not_a_problem(self):
        self.write("0-1.md", NOTE.replace("\nc\n", "\n"))
        current, problems = inspect(self.root)
        self.assertIn(
            "Ticket 0.1 (these parts are missing or empty: How I know it works)",
            current,
        )
        self.assertEqual(problems, [])

    def test_careless_headings_are_understood(self):
        note = NOTE.replace("## How I know it works", "###how i know it works:")
        note = note.replace("\nb\n", "\n## My own heading\nb\n")
        self.write("0-1.md", "\ufeff" + note)
        self.assertIn("Ticket 0.2", inspect(self.root)[0])

    def test_a_dash_or_a_comment_does_not_fill_a_part(self):
        for empty in ("-", "<!-- later -->"):
            self.write("0-1.md", NOTE.replace("\nc\n", f"\n{empty}\n"))
            self.assertIn("How I know it works", inspect(self.root)[0])

    def test_a_note_in_another_encoding_is_named(self):
        (self.root / "progress" / "0-1.md").write_bytes(NOTE.encode("utf-16"))
        self.assertIn("progress/0-1.md is not saved as UTF-8", inspect(self.root)[1][0])

    def test_only_a_clear_passed_counts(self):
        for good in ("Passed.", "**Passed**", "- passed", "Result: Passed. Clear."):
            self.assertTrue(is_passed(good), good)
        for bad in ("Repeat.", "Passed? No, repeat.", "Not passed", ""):
            self.assertFalse(is_passed(bad), bad)

    def test_a_skipped_ticket_is_a_problem(self):
        self.write("1-2.md", NOTE)
        self.assertEqual(len(inspect(self.root)[1]), 1)

    def test_a_long_note_is_a_problem(self):
        self.write("0-1.md", NOTE + "word " * 250)
        self.assertIn("The limit is 250", inspect(self.root)[1][0])

    def test_only_a_passed_show_opens_the_next_level(self):
        self.finish_level_1("Repeat. The path was not clear.")
        self.assertIn(
            "Show 1 (the result does not begin with Passed)", inspect(self.root)[0]
        )
        self.finish_level_1("Passed. The path was clear.")
        self.assertIn("Ticket 2.1", inspect(self.root)[0])

    def test_the_course_can_be_finished(self):
        for name, note, _ in course_steps(self.root):
            text = SHOW.format("Passed.") if name.startswith("Show") else NOTE
            self.write(note.name, text)
        self.assertEqual(inspect(self.root), (None, []))


if __name__ == "__main__":
    unittest.main()
