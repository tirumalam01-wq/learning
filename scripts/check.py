# /// script
# requires-python = ">=3.12"
# ///
"""Shows where the learner is, and reports notes that are missing, incomplete, or too long.

Run it from the root folder with: uv run scripts/check.py
It checks only what a script can check. It cannot tell whether the learner understands.
"""

from __future__ import annotations

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
WORD_LIMIT = 250


def read_text(path: Path) -> str | None:
    """Return the text of a file, or None when it is not saved as UTF-8."""
    try:
        return path.read_text(encoding="utf-8-sig")
    except UnicodeDecodeError:
        return None


def heading_key(line: str) -> str | None:
    """Return the words of a heading in one standard form, or None for other lines."""
    match = re.match(r"\s*#{1,6}\s*(.+)", line)
    return re.sub(r"[\s:#*_]+", " ", match[1]).strip().lower() if match else None


def sections(text: str, names: list[str]) -> dict[str, str]:
    """Split a note at the headings in names. Any other heading is part of the text."""
    keys = {heading_key("# " + name): name for name in names}
    found: dict[str, list[str]] = {}
    current: list[str] = []
    for line in text.splitlines():
        name = keys.get(heading_key(line))
        if name:
            current = found.setdefault(name, [])
        else:
            current.append(line)
    return {name: "\n".join(lines) for name, lines in found.items()}


def is_filled(body: str) -> bool:
    """A part is filled when it holds a letter or a number outside HTML comments."""
    return bool(re.search(r"\w", re.sub(r"<!--.*?-->", "", body, flags=re.DOTALL)))


def is_passed(result: str) -> bool:
    """Accept "Passed" at the start, with or without Markdown marks around it."""
    return bool(re.match(r"\W*(result\W+)?passed\b(?!\W*\?)", result, re.IGNORECASE))


def template_names(template: Path) -> list[str]:
    return re.findall(r"^## (.+?) *$", read_text(template) or "", flags=re.MULTILINE)


def course_steps(root: Path) -> list[tuple[str, Path, Path]]:
    """List every ticket and show in order, with its note and its template."""
    progress = root / "progress"
    steps = []
    for level in sorted((root / "levels").glob("*.md")):
        text = read_text(level) or ""
        for ticket in re.findall(r"^## Ticket (\d+\.\d+):", text, flags=re.MULTILINE):
            note = progress / f"{ticket.replace('.', '-')}.md"
            steps.append((f"Ticket {ticket}", note, progress / "TEMPLATE.md"))
        if re.search(r"^## Show$", text, flags=re.MULTILINE):
            number = level.name.split("-")[0]
            show = progress / f"show-{number}.md"
            steps.append((f"Show {number}", show, progress / "SHOW-TEMPLATE.md"))
    return steps


def find_gap(name: str, text: str, template: Path) -> str | None:
    """Say what a note still needs, or return None when it is complete."""
    names = template_names(template)
    written = sections(text, names)
    empty = [part for part in names if not is_filled(written.get(part, ""))]
    if empty:
        return "these parts are missing or empty: " + ", ".join(empty)
    if name.startswith("Show") and not is_passed(written["Result"]):
        return "the result does not begin with Passed"
    return None


def inspect(root: Path) -> tuple[str | None, list[str]]:
    """Return the current step and the problems. The step is None at the end."""
    current: str | None = None
    problems: list[str] = []
    for name, note, template in course_steps(root):
        gap: str | None
        if not note.exists():
            gap = f"progress/{note.name} does not exist"
        else:
            if current:
                problems.append(f"{name} was started before {current} was finished.")
            text = read_text(note)
            if text is None:
                gap = f"progress/{note.name} is not saved as UTF-8 text"
                problems.append(f"{name}: {gap}. Save it again as UTF-8.")
            else:
                words = len(text.split())
                if words > WORD_LIMIT:
                    problems.append(
                        f"{name} has {words} words. The limit is {WORD_LIMIT}."
                    )
                gap = find_gap(name, text, template)
        if gap and not current:
            current = f"{name} ({gap})"
    return current, problems


def main() -> int:
    current, problems = inspect(ROOT)
    print(f"Current step: {current}" if current else "The course is finished.")
    for problem in problems:
        print(f"Problem: {problem}")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
