# Ticket to product

This is a self-study course for people who want to build software with AI agents, and do it well.
Agents write the code. You learn to do the rest: decide, direct, check, and explain.

You begin with one exact ticket and one prompt. You end by deciding what a product needs.

## What you will learn

| Level | Skill | You will be able to |
|---|---|---|
| [0. Start](levels/0-start.md) | GitHub basics, and your starting point | Save, share, review, and undo a change |
| [1. Prompt](levels/1-prompt.md) | Prompt engineering | Give an agent what it needs to do one task well |
| [2. Scope](levels/2-scope.md) | Specification | Turn a short request into an agreed scope |
| [3. Design](levels/3-design.md) | Architecture | Read a proposed design and correct it |
| [4. Verify](levels/4-verify.md) | Review, testing, debugging, security | Prove what is right and find what is wrong |
| [5. Harness](levels/5-harness.md) | Harness engineering | Improve the rules and checks around an agent |
| [6. Direct](levels/6-direct.md) | Working with several agents | Split, delegate, compare, and control cost |
| [7. AI features](levels/7-ai-features.md) | Building with a model | Build a feature that calls a model, and test it |
| [8. Ship](levels/8-ship.md) | Running a live app | Release it safely, and recover when it breaks |
| [9. Decide](levels/9-decide.md) | Product judgment | Use evidence to choose, refuse, and explain |

## The app you will build

The app is called Lending desk. An office lends out laptops, cameras, and cables. Staff use the app
to record who has each item, and when it is due back.

You start with a very small version that works. It can list items and add an item. By the end, your
version can also:

- lend items, take them back, and show which ones are overdue
- keep a waiting list for an item that is on loan
- show the history and category of each item
- fill in a loan form from a typed sentence, with the help of a model
- run online, with a login

The page is built with React and TypeScript. The API is built with Python and FastAPI, and the data
is in SQLite. You do not need to know these tools before you start.

## The honesty rule

There are no marks and no scores. The answers are in the `teacher/` folder, and nothing stops you
from opening them. If you cheat, you lose the lesson. If you work through it, you learn.

Rough English is fine. "I don't know" is a good answer, because the teacher can help with it.

## Set up

You need Git, Python 3.12 or newer, [uv](https://docs.astral.sh/uv/), and Node. Use Node 24.15 or
a newer 24 release. Node 22.22.2 or a newer 22 release also works.

You also need two more things:

- **A GitHub account**, and a terminal that is signed in to it. `gh auth login` is one way, with the
  [GitHub CLI](https://cli.github.com/).
- **An AI coding agent** that can read files and run commands. Any provider is fine.

Before your first commit, tell Git who you are. Every commit shows this name and email to anyone who can
see the repo. GitHub gives you a private address in Settings, under Emails. It ends with `users.noreply.github.com`.

```bash
git config --global user.name "YOUR NAME"
git config --global user.email "YOUR-PRIVATE-GITHUB-ADDRESS"
```

Then follow these steps. If one fails, ask your agent to explain the error message.

1. Make your own private copy on GitHub. Press "Use this template", and then "Create a new repository".
   Keep the name `ticket-to-product`, and choose "Private".
2. In your copy, press "Code" and copy the address. Then clone it, which copies it to your computer:

   ```bash
   git clone ADDRESS-OF-YOUR-COPY
   ```

3. Open a terminal in the new `ticket-to-product` folder, and start the API:

   ```bash
   cd app/api
   uv sync
   uv run uvicorn lending.main:app --reload
   ```

4. Open a second terminal in the `ticket-to-product` folder, and start the web app:

   ```bash
   cd app/web
   npm install
   npm run dev
   ```

5. Open the address that the second terminal prints. You should see the title "Lending desk" and the
   message "There are no items yet". Add one item to confirm that everything works.
6. Open <http://127.0.0.1:8000/docs>. This page lets you call the API directly, without the web app.

Push your work to your own copy at the end of each day. This repo does not accept learners' work, so
never open a pull request here.

**Who can see your work?** In a private copy, only you and the people you invite can see it. If you have a
mentor, invite them in your copy's settings, under "Collaborators".

You can use the "Fork" button if you want to work in public. Everyone can then see your notes, prompts,
and branches, and you cannot make a fork private later. In both cases, never write passwords, keys, or
private facts about people in your notes.

## Your first day

1. Finish the setup above.
2. Read the next two parts of this page.
3. Start a teacher session. It will give you ticket 0.1, which teaches the GitHub steps.
4. Do ticket 0.2 in your usual way. Then start level 1 with the teacher.

## Two sessions, two jobs

You work with two separate AI sessions. Do not mix them.

**The teacher** asks you questions and reviews your work. Open your agent in the root folder and
send this message:

> Read teacher/TEACHER.md. You are my teacher. Start my next step.

**The builder** writes the code. Open a new session in the `app/` folder. You decide what to tell
it, and that is the skill you practise. Start a new builder session for each ticket, unless the
ticket asks for more than one.

You can use a different provider for each one.

## How each ticket works

1. **Scope.** Settle what is wanted. Write it in your note before anything is built.
2. **Design.** Ask the builder for its plan. Read it, and correct its assumptions.
3. **Build.** Create a branch from `main`, such as `ticket-1-1`. Let the builder work there.
4. **Verify.** Check each acceptance criterion yourself. Do not trust the builder's summary.
5. **Explain.** Answer the teacher's questions with other tools closed.
6. **Improve.** Decide whether a new rule or check would prevent a mistake you saw.

Then finish your note and commit it. Open a pull request inside your own copy, read it, and merge the
branch into `main`. Some tickets name other branches, and then you follow the ticket. [progress/README.md](progress/README.md) says what to write, and
where. To see where you are, run `uv run scripts/check.py`.

Levels 1 to 9 each end with a three-minute recording. You explain your work with no script and no
AI. If you have a mentor, give them [MENTOR.md](MENTOR.md).

## When you are stuck

1. Write what you expected and what happened.
2. Ask the teacher for a hint, and not for the answer.
3. After 30 minutes with no progress, start a new builder session with a better prompt.
4. If you still cannot continue, write what you do not know in your note, and ask a person.

## Licence

This course uses the [GNU Affero General Public License, version 3](LICENSE). You may use it, change it,
and share it. If you share a changed copy, or let people use one online, you must offer them its source
code under the same licence. Level 8 explains how to do that for your live app.
