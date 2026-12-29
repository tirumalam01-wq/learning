# Level 4: Verify

You receive work that looks finished. Some of it is wrong. You learn to prove which part.

## What you need to know

- Good writing is not evidence. An AI writes wrong and correct statements in the same confident
  style.
- A passing test proves only what the test checks. Ask what the test would miss.
- To trust a new test, see it fail first. Break the code, and run the test.
- An agent that reviews its own work in the same session often repeats its own mistake. Use a new
  session.
- A debugging agent likes to fix the place where the error appears. Ask for the cause and the
  proof before you accept a fix.
- Give your own list before you ask an AI for its list. If you ask first, you stop looking.

## Ticket 4.1: Test a report

Read [the report](../exercises/doubt/report.md). An AI wrote it from
[this data](../exercises/data/loans.csv). Its style is confident.

The data was taken on 31 March 2026. An empty `returned_on` means that the item was still out.

Acceptance criteria:

- You put each numbered claim into one of four groups. They are correct, wrong, misleading, and not
  supported by the data.
- An agent may write the calculations. You check each important number in a second way.
- You rewrite the report yourself in at most 100 words, with only what you can prove.

Questions:

1. Which claim had correct numbers but a wrong conclusion?
2. When is the average a bad description of a typical case?
3. Which sentence did you believe at first, and why?

## Ticket 4.2: Review code that passes its tests

Read [the rules](../exercises/review/SPEC.md). Then review `late_fee.py` and its tests in the
same folder. All the tests pass. The code does not follow the rules.

Run the tests with this command:

```bash
cd exercises/review
uv run --project ../../app/api pytest -q
```

Acceptance criteria:

- You write your own list of problems first. Each comment says what is wrong, what effect it has,
  and how you know.
- Then an agent in a new session reviews the same files. You compare the two lists.
- Each real problem has a test that fails because of it.
- After the fix, every correct test passes. You corrected any test that expected a wrong result.

Questions:

1. How can all the tests pass when the code is wrong?
2. What did the agent find that you missed, and what did you find that it missed?
3. Which problem would a user notice last?

## Ticket 4.3: Find a hidden bug

Commit your work. Ask the teacher to create a branch and put one realistic bug in your app. Look away
until the teacher says that it is ready. The teacher tells you only what a user would report.

Do not compare the branch with `main` until you have found the cause. Tell the builder the same.

Acceptance criteria:

- You write your first guess before you open any code or ask any AI.
- You can make the bug happen every time, and you write the steps.
- You direct a builder to find the cause. It must show proof before it changes anything.
- A new test fails with the bug and passes with the fix.
- You look for the same mistake in other places.

Questions:

1. What was your first guess, and what proved it right or wrong?
2. What is the difference between the cause and the symptom here?
3. Why did the existing tests not catch it?

## Ticket 4.4: Attack your own app

Try to make your own app do something it should not do. Use only the copy on your computer.

Acceptance criteria:

- You try unusual input in every field. Include HTML, quotes, very long text, and other languages.
- You call the API directly, and you skip every check that the page makes.
- You search the code and the Git history for passwords and keys.
- For each package the builder added, you confirm that it is real, needed, and maintained.
- You rank what you find by the harm it could do. If the most serious problem is that there is no
  login, leave it open, because level 8 returns to it. Fix the next one.

Questions:

1. Who can change a loan today, and how would you find out who did it?
2. Why can an agent recommend a package that does not exist? Why is that dangerous?
3. Which problem did you decide not to fix, and who should agree to that?

## Show

Record three minutes. Explain one mistake that looked correct, and how you proved it was wrong.
