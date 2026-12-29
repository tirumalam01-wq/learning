# Level 0: Start

You learn the GitHub steps that every ticket uses. Then you record how you work today.

## What you need to know

- A commit is a saved step, with a message that says what changed.
- A branch is a separate line of commits. You can work there without changing `main`.
- To push is to send your commits to GitHub. To pull is to bring commits from GitHub to your computer.
- A pull request shows the difference between two branches, so that somebody can read it before the
  merge. A merge joins one branch into another.
- A conflict happens when two branches change the same line. Git asks you to choose the result.
- Agents make many changes quickly. These steps let you see each change, and undo it.

## Ticket 0.1: Learn the GitHub cycle

Type each command yourself in this ticket. An AI may explain a command, but it may not run it. If you
already know these steps, do them quickly and go on.

Do everything in your own copy of the repo. Its address holds your own user name. If you made a fork,
GitHub may first suggest the original repo for a pull request. Change "base repository" to your fork.

Acceptance criteria:

- `git remote -v` shows your own user name for `origin`.
- On a branch named `practice`, you add the file `progress/0-1-practice.md`. It holds one sentence about
  what you want to learn. You commit it and push the branch.
- You open a pull request inside your copy, read the difference, and merge it. Then you update `main` on
  your computer.
- You create a conflict on purpose. You change the same sentence on `main` and on a new branch, and then
  you merge them. You choose the final sentence.
- You make one new small commit and push it. Then you undo it with a new commit, and push that too.
  `git revert` does this.
- You copy `progress/TEMPLATE.md` to `progress/0-1.md`, fill in each part, commit it, and push it.

Questions:

1. What is on your computer but not on GitHub after a commit?
2. Why is it safer for an agent to work on a branch than on `main`?
3. Why do we undo a pushed commit with a new commit, and not by deleting it?

## Ticket 0.2: Rename an item

Staff sometimes type the wrong name. Let them rename an item on the page.

Work in your usual way, with any AI. The teacher gives no help and no review for this ticket. At the end
of the course, you do a similar ticket and compare the two.

Acceptance criteria:

- You save every prompt that you send in `progress/0-2-prompts.md`.
- You write how long the work took, and how many times you had to correct the AI.
- You keep the code on a branch named `baseline`. You push it, but you do not merge it.
- You record yourself for two minutes, without AI. You explain how the change works, and you say
  how you know that it works.
- You copy `progress/TEMPLATE.md` to `progress/0-2.md`, and you fill in each part.
- Your prompts and your note are on the `main` branch, so that you can find them later.

Do not repeat the recording to improve it. An honest record is more useful to you later.

Questions:

1. Which part of the change could you not explain?
2. What did you check, and what did you only assume?
