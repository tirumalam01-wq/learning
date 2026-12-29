# Level 9: Decide

Nobody gives you a ticket. You decide what to build, and you explain the decision.

## What you need to know

- Agents make building cheap. They do not make every feature worth having. Each one must be
  understood, tested, and supported for years.
- People often ask for a solution. Find the problem behind it.
- A number is useful when it could change a decision. If no result would change it, do not measure.
- A count and a rate can point to different answers. Always ask how many cases are behind a rate.
- A clear "no" with a reason is kinder than a "maybe" that never happens.
- An AI can argue for any choice. Ask it to argue against yours.

## Ticket 9.1: Recommend one action from data

The lending desk can change one thing next month. Use
[the loan data](../exercises/data/loans.csv) to recommend it.

Acceptance criteria:

- You start from the facts that you proved in ticket 4.1. You do not calculate them again.
- You ask the data one new question that could change your recommendation. For example, does the length
  of the loan explain the late returns? You write what you expect before you calculate it.
- You check the new answer in two ways, and another person can run your calculation again.
- Your page has at most 300 words, and the first sentence is the recommendation.
- It says what the data does not show, and what result would prove you wrong.
- The teacher plays a manager who disagrees. You answer three objections.

Questions:

1. Was your expectation right, and how did the answer change your recommendation?
2. What is your weakest argument?
3. What data would you collect next?

## Ticket 9.2: Choose two of eight

You have time for two of these requests:

1. Send a reminder by email the day before an item is due.
2. Add a dark theme.
3. Lend several items at once.
4. Record damage when an item is returned.
5. Print a label with a code for each item.
6. Export all loans to a spreadsheet.
7. Add a page where each borrower sees their own loans.
8. Block people who return items late three times.

Acceptance criteria:

- You interview at least three requesters. The teacher plays each one.
- You write one page of at most 300 words. It names your two choices and gives the reasons.
- For each choice, you say who it helps, how you will know that it worked, and its largest risk.
- For each of the other six, you give one sentence that says why it must wait.
- You ask an agent to argue against your choice. You answer its best argument.

Questions:

1. Which request was the hardest to refuse?
2. Which request was a solution that hid a different problem?
3. What new fact would change your decision?

## Ticket 9.3: Deliver one choice

Write your own ticket for your first choice. Then deliver it with agents and your harness.

Acceptance criteria:

- Your ticket has acceptance criteria that another person could check.
- You name one part that you left out to finish sooner.
- The feature works in the live app, has tests, and meets your criteria.
- Before the release, you say how you would go back if it fails.
- If you closed the live app, a preview is enough.
- You find one older feature that is not worth its cost, and you remove it safely.
- You write a release note of at most 80 words for the people who use the desk.

Questions:

1. What did you remove, and who will notice?
2. Where did your ticket turn out to be wrong?
3. What would you do differently if you had half the time?

## Ticket 9.4: Say no

Acceptance criteria:

- You write to one requester from ticket 9.2 and refuse the request, in at most 100 words. You
  write it without AI.
- The teacher plays that person, who is unhappy. You answer without a false promise.
- You write what you would build in the next month, and what you would not.

Questions:

1. What was true in the unhappy person's complaint?
2. Which sentence in your message would you change now?
3. Is there anything you should promise, and when?

## Ticket 9.5: Compare yourself with the start

Do this ticket in the way you work now: "Staff want to retire an old item. It must leave the list,
but its loans must stay." The teacher gives no help until you finish.

Then open the `baseline` branch, your first prompts, and your first recording.

Acceptance criteria:

- You save every prompt, the time, and the number of corrections, as you did in ticket 0.2.
- You record yourself for two minutes, without AI. You explain how the change works, and you say how
  you know that it works.
- You compare both tickets in a table. Include scope, prompts, checks, and explanation.
- You name two skills that improved, and one that still needs work.
- You write one change that would make this course better.

Questions:

1. What do you now do before you ask an agent to build?
2. What would you refuse to merge today that you accepted at the start?
3. What will you learn next, and how?

## Show

Record three minutes. Explain what you chose, what you refused, and what you may be wrong about.
