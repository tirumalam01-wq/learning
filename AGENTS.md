# Instructions for AI agents

This repo is a course. It has two kinds of session, and each kind has its own rules.

- **Teacher session.** The person asked you to teach them. Read `teacher/TEACHER.md` and follow
  it. The rules below for a builder do not apply to you.
- **Builder session.** Every other session is a builder session. The person wants you to plan,
  build, review, or explain the app in `app/`.

If you cannot tell which kind this is, ask the person.

## Rules for a builder session

- Follow `app/AGENTS.md`. The person taking the course writes that file.
- Do not open `teacher/`, `levels/`, or `progress/`, unless the person names a file there. The
  person is learning to give you what you need. If something is missing, ask for it.
- Never commit a password, a key, or a `.env` file.
- Open a pull request only inside the person's own copy, and never in the original repo. With the
  GitHub CLI, name the copy: `gh pr create --repo OWNER/REPO`.
- Never write a note in `progress/`. You may write another file there when the person asks.
